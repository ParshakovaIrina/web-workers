self.onmessage = (e) => {
    const { command, timeout } = e.data;
    if (command === 'start') {
        const result = slowFunction(timeout);
        self.postMessage(result);
    }
};

const slowFunction = (timeout = 3000) => {
    let start = performance.now();
    let x = 0;
    let i = 0;
    do {
        i += 1;
        x += (Math.random() - 0.5) * i;
    } while (performance.now() - start < timeout);
    return `Рассчитано x=${x}`;
};