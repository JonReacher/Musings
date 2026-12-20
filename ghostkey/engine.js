// One job at a time. Start its deadline only after the runtime is ready.
let worker, pending, timer, status, waiting;
const kernel = document.querySelector('#kernel');

function update(label, state) {
  status = state;
  kernel.textContent = label;
  kernel.dataset.state = state;
  kernel.disabled = state !== 'failed';
}

function finish(result) {
  clearTimeout(timer);
  pending?.(result);
  pending = null;
}

function fail() {
  waiting = null;
  worker?.terminate();
  update('Retry Python', 'failed');
  finish({ error: 'Python could not start. Check the connection, then click Retry Python.' });
}

function boot() {
  update('Starting Python…', 'loading');
  try {
    worker = new Worker('worker.js');
    timer = setTimeout(fail, 60000);
    worker.onerror = fail;
    worker.onmessage = ({ data }) => {
      if (data.ready) {
        clearTimeout(timer);
        update('Python ' + data.ready, 'ready');
        if (waiting) {
          const payload = waiting;
          waiting = null;
          execute(payload);
        }
      } else if (data.failed) {
        console.error(data.failed);
        fail();
      } else {
        finish(data);
      }
    };
  } catch {
    fail();
  }
}

export function run(code, task) {
  if (pending) return Promise.resolve({ error: 'A script is still running.' });
  if (status === 'failed') return Promise.resolve({ error: 'Click Retry Python to reconnect.' });
  return new Promise((resolve) => {
    pending = resolve;
    if (status === 'loading') waiting = { code, task };
    else execute({ code, task });
  });
}

function execute(payload) {
  timer = setTimeout(() => {
    worker.terminate();
    finish({ error: 'Time limit reached (5 seconds). Does your loop ever stop? Restarting Python…' });
    boot();
  }, 5000);
  worker.postMessage(payload);
}

kernel.onclick = boot;
boot();
