importScripts('vendor/pyodide/pyodide.js');

async function start() {
  const [py, response] = await Promise.all([
    loadPyodide({ indexURL: new URL('vendor/pyodide/', self.location).href }),
    fetch('runner.py'),
  ]);
  if (!response.ok) throw Error('Could not load runner.py');
  py.runPython(await response.text());
  const evaluate = py.globals.get('evaluate');
  self.onmessage = ({ data }) => {
    try {
      postMessage(JSON.parse(evaluate(JSON.stringify(data))));
    } catch (err) {
      postMessage({ error: String(err).slice(-600) });
    }
  };
  postMessage({ ready: py.runPython("'.'.join(map(str, sys.version_info[:2]))") });
}
start().catch((err) => postMessage({ failed: String(err) }));
