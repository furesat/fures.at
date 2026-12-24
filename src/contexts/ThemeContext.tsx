import { useCallback, useSyncExternalStore } from "react";

export type SiteTheme = "light" | "dark";

/**
 * Light is the default; only the visitor's own choice switches to dark. The
 * attribute on <html> is the single source: index.html sets it before the
 * first paint, so a stored dark choice never flashes light.
 */
const listeners = new Set<() => void>();

const read = (): SiteTheme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function useTheme(): { theme: SiteTheme; toggle: () => void } {
  const theme = useSyncExternalStore<SiteTheme>(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    read,
    () => "light"
  );

  const toggle = useCallback(() => {
    const next = read() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("fures-theme", next);
    } catch {
      // A blocked storage only means the choice is not remembered.
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { theme, toggle };
}
