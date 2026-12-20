"""Run each example in a fresh directory with its own inputs and namespace."""
import ast
import contextlib
import csv
import io
import json
import re
import sys
import tempfile
import traceback
from pathlib import Path


class Console(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 16000:
            raise RuntimeError("Output too long. Check print() inside your loops.")
        return super().write(text)


def same(actual, expected):
    # bool subclasses int, but a radio asking for True shouldn't accept 1.
    if isinstance(expected, (int, float)) and type(actual) in (int, float):
        return not isinstance(expected, bool) and abs(actual - expected) < 1e-8
    if type(actual) is not type(expected):
        return False
    if isinstance(expected, list):
        return len(actual) == len(expected) and all(map(same, actual, expected))
    if isinstance(expected, dict):
        return actual.keys() == expected.keys() and all(same(actual[k], v) for k, v in expected.items())
    return actual == expected


def hint(error):
    return {
        'SyntaxError': 'Check your quotes, brackets and colons.',
        'IndentationError': 'Indent the whole block by four spaces after a colon.',
        'NameError': 'Check spelling and case. Put literal text in quotes.',
        'IndexError': 'Indexes start at 0. Check the length before reading an item.',
        'KeyError': 'Check the available keys or use .get() with a fallback.',
        'ValueError': 'Inspect the input before converting or unpacking it.',
        'TypeError': 'Check your argument types and whether your function returns a value.',
        'AttributeError': 'Check the object type and method name.',
        'FileNotFoundError': 'Check the filename and use a relative path.',
        'EOFError': 'There are no more input lines in this example.',
    }.get(type(error).__name__, '')


def check_case(code, task, case, out):
    env = {'__name__': '__main__', '__file__': code.co_filename}
    env.update(case.get('vars', {}))
    for name, content in case.get('files', {}).items():
        Path(name).write_text(content, encoding='utf-8')
    sys.stdin = io.StringIO(case.get('stdin', ''))
    sys.argv = [code.co_filename, *case.get('argv', [])]
    if task.get('pre'):
        exec(task['pre'], env)
    if 'inject' in case:
        exec(case['inject'], env)
        try:
            exec(code, env)
        except AssertionError:
            if case['reject']:
                return ''
            raise
        return 'Tests missed a broken version. Try another boundary.' if case['reject'] else ''
    exec(code, env)
    if task.get('verify'):
        # Side contracts have their own simulation. A printed message never passes a check.
        exec(task['verify'], env)
        return '' if env.get('ok') is True else 'Contract conditions unmet. ' + task['story']
    if 'fn' in task:
        if not callable(env.get(task['fn'])):
            return f"Define a function named {task['fn']}."
        result = env[task['fn']](*case['args'])
        out.returned = repr(result)[:1200]
    elif 'file' in task or 'outputArg' in task:
        path = Path(task['file'] if 'file' in task else case['argv'][task['outputArg']])
        if not path.is_file():
            return f"Create {path.name} in the working directory."
        result = path.read_text(encoding='utf-8')
        if task.get('format') == 'json':
            result = json.loads(result)
        elif task.get('format') == 'csv':
            result = list(csv.reader(io.StringIO(result)))
    elif 'x' in case:
        result = out.getvalue().rstrip('\n')
    else:
        return ''
    expected = case['x']
    if not same(result, expected):
        label = 'Returned' if 'fn' in task else 'Received'
        detail = '\nUse return to send a value back to the caller.' if 'fn' in task and result is None else ''
        return f"Expected  {expected!r}\n{label}  {result!r}"[:1200] + detail
    return ''


def grade(code, task):
    out = Console()
    cases = task.get('cases', [task])
    current = ''
    index = 0
    filename = task.get('filename', 'ghostkey.py')
    try:
        tree = ast.parse(code, filename)
        compiled = compile(tree, filename, 'exec')
        # Canonicalize quotes and spacing and discard comments before technique checks.
        normalized = ast.unparse(tree)
        for index, case in enumerate(cases):
            current = case.get('label', '')
            out = Console()
            with tempfile.TemporaryDirectory() as root, contextlib.chdir(root), \
                    contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
                error = check_case(compiled, task, case, out)
            if error:
                return dict(error=error, output=out.getvalue(), case=current, passed=index)
            if index == 0:
                example = out.getvalue()
                returned = getattr(out, 'returned', None)
        if any(not re.search(pattern, normalized) for pattern in task.get('m', [])) or \
                any(re.search(pattern, normalized) for pattern in task.get('n', [])):
            return dict(error=task.get('nm') or 'The result matches. Use the technique requested in the brief.',
                        output=example)
        return dict(ok=True, output=example, returned=returned, passed=len(cases), signal=task.get('has'))
    except BaseException as exc:
        line = getattr(exc, 'lineno', None)
        for frame in traceback.extract_tb(exc.__traceback__):
            if frame.filename == filename:
                line = frame.lineno
        where = f'Line {line} · ' if line else ''
        message = exc.msg if isinstance(exc, SyntaxError) else str(exc)
        return dict(error=f'{where}{type(exc).__name__}: {message[:500]}\n{hint(exc)}',
                    case=current, output=out.getvalue(), line=line, passed=index)


def evaluate(payload):
    data = json.loads(payload)
    argv, stdin = sys.argv, sys.stdin
    try:
        return json.dumps(grade(data['code'], data['task']))
    finally:
        sys.argv, sys.stdin = argv, stdin
