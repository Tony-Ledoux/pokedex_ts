export class Cache {
  #cache = new Map<string, CacheEntry<unknown>>();
  #interval: number;
  #reapIntervalId: NodeJS.Timeout| undefined;
  
  constructor(interval:number) {
    this.#interval = interval;
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  add<T>(key: string, value: T) {
    this.#cache.set(key, { createdAt: Date.now(), val: value });
  }

  get<T>(key: string): T | undefined {
    return this.#cache.get(key)?.val as T | undefined;
  }

  #reap():void {
    // Remove entries older than this.#interval milliseconds
    for (const [key, entry] of this.#cache.entries()) {
      if (Date.now() - entry.createdAt > this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  stopReapLoop(): void {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }
}

export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};