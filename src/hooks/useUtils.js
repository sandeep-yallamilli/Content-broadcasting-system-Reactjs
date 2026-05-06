import { useState, useCallback, useRef } from 'react';

/**
 * useDebounce – delays updating a value until after a given delay.
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  const timeoutRef = useRef(null);

  const debounced = useCallback(
    (val) => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setDebouncedValue(val), delay);
    },
    [delay]
  );

  return [debouncedValue, debounced];
}

/**
 * useDisclosure – open/close toggle for modals/drawers.
 */
export function useDisclosure(initial = false) {
  const [isOpen, setIsOpen] = useState(initial);
  const open    = useCallback(() => setIsOpen(true), []);
  const close   = useCallback(() => setIsOpen(false), []);
  const toggle  = useCallback(() => setIsOpen((v) => !v), []);
  return { isOpen, open, close, toggle };
}

/**
 * useUploadProgress – tracks axios upload progress (0-100).
 */
export function useUploadProgress() {
  const [progress, setProgress] = useState(0);
  const onProgress = useCallback((event) => {
    const pct = Math.round((event.loaded / event.total) * 100);
    setProgress(pct);
  }, []);
  const reset = useCallback(() => setProgress(0), []);
  return { progress, onProgress, reset };
}

/**
 * useLocalStorage – synced localStorage state.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
