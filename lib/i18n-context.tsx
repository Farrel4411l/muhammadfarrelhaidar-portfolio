"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "id";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: <A, B>(enVal: A, idVal: B) => A | B;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  t: (enVal) => enVal,
});

const STORAGE_KEY = "farrel_portfolio_locale";
let memoryLocale: Locale = "en";
const listeners = new Set<() => void>();

function subscribeLocale(callback: () => void): () => void {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", callback);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", callback);
    }
  };
}

function getClientLocaleSnapshot(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") {
      memoryLocale = saved;
      return saved;
    }
  } catch {
    // Fallback to in-memory locale in restricted storage contexts
  }
  return memoryLocale;
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

function writeClientLocale(next: Locale) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage write errors
  }
  listeners.forEach((cb) => cb());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    writeClientLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getClientLocaleSnapshot();
    writeClientLocale(current === "en" ? "id" : "en");
  }, []);

  const t = useCallback(
    <A, B>(enVal: A, idVal: B): A | B => (locale === "id" ? idVal : enVal),
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
