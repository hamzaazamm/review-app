import { useCallback, useEffect, useState } from "react";

export function usePersistedBanner(key, defaultValue = true) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) setValue(JSON.parse(stored));
    } catch {
      // localStorage unavailable
    }
  }, [key]);

  const setValuePersisted = useCallback((next) => {
    setValue((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      try {
        localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // localStorage unavailable
      }
      return resolved;
    });
  }, [key]);

  return [value, setValuePersisted];
}
