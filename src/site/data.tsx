import { createContext, useContext, useEffect, useState } from "react";

export interface PostEntry { slug: string; title: string; excerpt: string; date: string | null }
export interface Post extends PostEntry { lang: string; image: string | null; imageAlt: string; html: string }

/** Prerendering reads the JSON files from memory; the browser fetches them. */
export type DataReader = (path: string) => unknown;
export const DataSource = createContext<DataReader | null>(null);

const cache = new Map<string, unknown>();

/** The prerendered page carries the data it was made from, so the first render needs no request. */
export function readEmbeddedData() {
  const script = document.getElementById("page-data");
  if (!script?.textContent) return;
  for (const [path, value] of Object.entries(JSON.parse(script.textContent) as Record<string, unknown>)) cache.set(path, value);
}

/** undefined while loading, null when there is no such file. */
export function useData<T>(path: string): T | null | undefined {
  const source = useContext(DataSource);
  const [, refresh] = useState(0);

  useEffect(() => {
    if (cache.has(path)) return;
    let current = true;
    fetch(path)
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null)
      .then((value: unknown) => {
        cache.set(path, value);
        if (current) refresh((count) => count + 1);
      });
    return () => {
      current = false;
    };
  }, [path]);

  return (source ? source(path) ?? null : cache.get(path)) as T | null | undefined;
}
