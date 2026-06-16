"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const THEME_KEY = "kedar-edits-theme";
const listeners = new Set();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return localStorage.getItem(THEME_KEY) === "dark";
}

function getServerSnapshot() {
  return false;
}

export function useTheme() {
  const darkMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    const next = !getSnapshot();
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
    emitChange();
  }, []);

  return { darkMode, toggleDarkMode };
}
