import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test("stores values under separate keys and replaces an existing value", () => {
  const cache = new Cache(5000); // 5 seconds interval for reaping
  cache.add("first", { name: "original" });
  cache.add("second", 0);
  cache.add("first", { name: "updated" });
  try{
  expect(cache.get<{ name: string }>("first")).toEqual({ name: "updated" });
  expect(cache.get<number>("second")).toBe(0);
  expect(cache.get("missing")).toBeUndefined();
  } finally {
    cache.stopReapLoop(); // Stop the reaping loop after the test
  }
});

test("reaps old entries after the specified interval", async () => {
const cache = new Cache(100); // 100 milliseconds interval for reaping
  try {
    cache.add("temp", "value");
    expect(cache.get<string>("temp")).toBe("value");
    await expect.poll(() => cache.get<string>("temp"), {
      interval: 50,
      timeout: 1000, // Wait up to 1000ms for the entry to be reaped
    }).toBeUndefined();
  } finally {
    cache.stopReapLoop(); // Stop the reaping loop after the test
  }
});
