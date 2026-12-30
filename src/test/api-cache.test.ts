import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { adminApi, clearApiCache, clearToken, publicApi, setToken } from "@/lib/api";

const jsonResponse = (value: unknown) =>
  new Response(JSON.stringify(value), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

describe("public API response cache", () => {
  beforeEach(() => {
    clearApiCache();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ data: [] })));
  });

  afterEach(() => {
    clearToken();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("deduplicates identical in-flight catalogue requests", async () => {
    let resolveResponse: ((response: Response) => void) | undefined;
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveResponse = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const first = publicApi.products({ page: 1, per_page: 24 });
    const second = publicApi.products({ page: 1, per_page: 24 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    resolveResponse?.(jsonResponse({ data: [{ id: 1 }] }));

    await expect(first).resolves.toEqual({ data: [{ id: 1 }] });
    await expect(second).resolves.toEqual({ data: [{ id: 1 }] });
  });

  it("keeps query variants in separate cache entries", async () => {
    const fetchMock = vi.mocked(fetch);

    await publicApi.products({ page: 1, per_page: 24 });
    await publicApi.products({ page: 2, per_page: 24 });
    await publicApi.products({ per_page: 24, page: 1 });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("expires cached categories after the configured freshness window", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.mocked(fetch);

    await publicApi.categories();
    await publicApi.categories();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(30 * 60_000 + 1);
    await publicApi.categories();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("isolates public read entries between authenticated sessions", async () => {
    const fetchMock = vi.mocked(fetch);

    setToken("session-one", "website");
    await publicApi.products();
    setToken("session-two", "website");
    await publicApi.products();

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not cache failed responses", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("{}", { status: 503, statusText: "Unavailable" }))
      .mockResolvedValueOnce(jsonResponse({ data: [{ id: 2 }] }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(publicApi.products()).rejects.toThrow();
    await expect(publicApi.products()).resolves.toEqual({ data: [{ id: 2 }] });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("invalidates public reads after a successful mutation", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ data: [] }));
    vi.stubGlobal("fetch", fetchMock);

    await publicApi.categories();
    await publicApi.categories();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await adminApi.createCategory({ name: "Catalog update" });
    await publicApi.categories();
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
