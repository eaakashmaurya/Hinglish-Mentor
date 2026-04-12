import { useState, useEffect } from "react";

const STORAGE_KEY = "hinglish_guru_progress";

export function useProgress() {
  const [practiced, setPracticed] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return new Set(JSON.parse(stored) as string[]);
      }
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...practiced]));
    } catch {
      // ignore
    }
  }, [practiced]);

  const markPracticed = (id: string) => {
    setPracticed((prev) => new Set([...prev, id]));
  };

  const togglePracticed = (id: string) => {
    setPracticed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const isPracticed = (id: string) => practiced.has(id);

  const resetLevel = (ids: string[]) => {
    setPracticed((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.delete(id));
      return next;
    });
  };

  return { practiced, markPracticed, togglePracticed, isPracticed, resetLevel };
}
