import { useState, useCallback } from "react";
import { levels, type LearningItem } from "@/data/content";

const BASE_URL = import.meta.env.BASE_URL?.replace(/\/$/, "") ?? "";

type LevelType = "words" | "phrases" | "sentences";

const levelTypeMap: Record<1 | 2 | 3, LevelType> = {
  1: "words",
  2: "phrases",
  3: "sentences",
};

export function useInfiniteContent(levelId: 1 | 2 | 3) {
  const staticItems = levels.find((l) => l.id === levelId)?.items ?? [];
  const [dynamicItems, setDynamicItems] = useState<LearningItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const allItems = [...staticItems, ...dynamicItems];

  const fetchMore = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(null);

    const levelType = levelTypeMap[levelId];
    const existingHinglish = allItems.map((i) => i.hinglish);
    const excludeParam = existingHinglish.slice(0, 40).join(",");

    try {
      const res = await fetch(
        `${BASE_URL}/api/hinglish/generate?level=${levelType}&count=10&exclude=${encodeURIComponent(excludeParam)}`
      );
      if (!res.ok) throw new Error("Failed to load");
      const data = (await res.json()) as { items: LearningItem[] };
      setDynamicItems((prev) => [...prev, ...data.items]);
    } catch {
      setError("Could not load more. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [levelId, loading, allItems]);

  return { allItems, loading, error, fetchMore };
}
