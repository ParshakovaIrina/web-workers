
const worker2 = new Worker('thread2.js');

worker2.onmessage = function(e) {
    postMessage( e.data.result );
    worker2.terminate();
};

self.onmessage = function(e) {
    if (e.data.command === 'start') {
        worker2.postMessage({ command: 'calculate', timeout: e.data.timeout });
    }
};