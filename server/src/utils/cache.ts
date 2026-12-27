interface CacheEntry<T> {

    data: T;
    expiresAt: number;

}

export class Cache<T> {

    private storage = new Map<string, CacheEntry<T>>();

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
            data: data,
            expiresAt: Date.now() + ttl
        });

    }

}