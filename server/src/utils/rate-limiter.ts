const INTERVAL = 1000;

let nextRequest = 0;

export const waitForRateLimit = async (): Promise<void> => {

    const now = Date.now();

    const scheduledTime = Math.max(now, nextRequest);

    nextRequest = scheduledTime + INTERVAL;

    const delay = scheduledTime - now;

    if (delay > 0) {

        await new Promise<void>(resolve =>
            setTimeout(resolve, delay)
        );

    }

};