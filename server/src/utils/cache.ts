interface CacheEntry<T> {

    data: T;
    expiresAt: number;

}


export class Cache<T> {

    private storage = new Map<string, CacheEntry<T>>();

    private pending = new Map<string, Promise<T>>();


    get(key: string): T | undefined {

        const entry = this.storage.get(key);

        if (!entry) {

            return undefined;

        }

        if (Date.now() >= entry.expiresAt) {

            this.storage.delete(key);

            return undefined;

        }

        return entry.data;

    }


    set(key: string, data: T, ttl: number): void {

        this.storage.set(key, {

            data,
            expiresAt: Date.now() + ttl

        });

    }


    async getOrFetch(
        key: string,
        fetcher: () => Promise<T>,
        ttl: number
    ): Promise<T> {

        const cached = this.get(key);

        if (cached !== undefined) {

            console.log("CACHE HIT:", key);

            return cached;

        }


        const existing = this.pending.get(key);

        if (existing) {

            console.log("PENDING REQUEST:", key);

            return existing;

        }


        console.log("CACHE MISS:", key);


        const promise = Promise.resolve()
            .then(fetcher)
            .then(data => {

                this.set(key, data, ttl);

                return data;

            })
            .finally(() => {

                this.pending.delete(key);

            });


        this.pending.set(key, promise);

        return promise;

    }

}