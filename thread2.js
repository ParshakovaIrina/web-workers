self.onmessage = function(e) {
    if (e.data.command === 'calculate') {
        const slowFunction = (timeout = 3000) => {
            let start = performance.now();
            let x = 0;
            let i = 0;
            while (performance.now() - start < timeout) {
                i += 1;
                x += (Math.random() - 0.5) * i;
            }
            return `Результат вычислений: x=${x}`;
        };

        const result = slowFunction(e.data.timeout);
        self.postMessage({ result });
    }
};