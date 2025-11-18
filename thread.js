const cache = {
    result: null
};

self.addEventListener('activate', (evt) => {
    evt.waitUntil(self.clients.claim());
});

const slowFunction = (timeout = 2000) => {
    return new Promise(resolve => {
        setTimeout(() => {
            const result = Math.random().toFixed(5);
            resolve(result);
        }, timeout);
    });
};

const getCachedResult = async () => {
    if (cache.result) {
        return cache.result;
    } else {
        return null;
    }
};

const recalculateAndCache = async () => {
    const result = await slowFunction();
    cache.result = result;
    return result;
};

const broadcastResult = async (result) => {
    const clients = await self.clients.matchAll({ includeUncontrolled: true });
    for (const client of clients) {
        client.postMessage({ type: 'result', payload: result });
    }
};

self.addEventListener('message', async (evt) => {
    const data = evt.data;
    if (!data || !data.type) return;

    switch (data.type) {
        case 'getCached':
        {
            const res = await getCachedResult();
            if (res) {
                await broadcastResult(res);
            } else {
                const result = await recalculateAndCache();
                await broadcastResult(result);
            }
            break;
        }
        case 'recalculate':
        {
            const result = await recalculateAndCache();
            await broadcastResult(result);
            break;
        }
    }
});