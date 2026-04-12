import { useState, useEffect } from "react";
import { useProgress } from "@/hooks/useProgress";
import { useInfiniteContent } from "@/hooks/useInfiniteContent";
import { LearningCard } from "@/components/LearningCard";
import { Loader2 } from "lucide-react";
import { levels } from "@/data/content";

interface LearnPageProps {
  levelId: 2 | 3 | 4;
  onBack: () => void;
}

export function LearnPage({ levelId, onBack }: LearnPageProps) {
  const level = levels.find((l) => l.id === levelId)!;
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isPracticed, togglePracticed } = useProgress();
  const { allItems, loading, error, fetchMore } = useInfiniteContent(levelId);

  const currentItem = allItems[currentIndex];
  const practicedCount = allItems.filter((item) => isPracticed(item.id)).length;

  useEffect(() => {
    const nearEnd = currentIndex >= allItems.length - 3;
    if (nearEnd && !loading && allItems.length > 0) {
      fetchMore();
    }
  }, [currentIndex, allItems.length, loading, fetchMore]);

  const handleNext = () => {
    if (currentIndex < allItems.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const isAtLastLoaded = currentIndex === allItems.length - 1;
  const canGoNext = !isAtLastLoaded || loading;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-blue-700 text-base font-semibold hover:text-blue-900 transition-colors"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          ← होम
        </button>
        <div className="flex-1 text-center">
          <h1
            className="text-base font-bold text-gray-900"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            {level.name}
          </h1>
        </div>
        <div className="text-right">
          <span className="text-base font-bold text-green-700">{practicedCount}</span>
          <span
            className="text-sm text-gray-400"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            {" "}अभ्यास
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-4 py-5 max-w-lg mx-auto w-full">
        {!currentItem ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <p
              className="text-gray-500"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              लोड हो रहा है…
            </p>
          </div>
        ) : (
          <>
            <LearningCard
              item={currentItem}
              itemNumber={currentIndex + 1}
              total={allItems.length}
              isPracticed={isPracticed(currentItem.id)}
              onTogglePracticed={() => togglePracticed(currentItem.id)}
              onNext={handleNext}
              onBack={handleBack}
              canGoBack={currentIndex > 0}
              canGoNext={canGoNext}
            />

            {loading && (
              <div
                className="mt-4 flex items-center gap-2 text-sm text-blue-600"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>AI से नए शब्द ला रहे हैं…</span>
              </div>
            )}

            {error && !loading && (
              <div className="mt-4 flex flex-col items-center gap-2">
                <p
                  className="text-sm text-red-600"
                  style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                >
                  {error}
                </p>
                <button
                  onClick={fetchMore}
                  className="text-sm text-blue-600 underline"
                  style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                >
                  फिर कोशिश करें
                </button>
              </div>
            )}

            {isAtLastLoaded && !loading && !error && (
              <div className="mt-4 text-center">
                <button
                  onClick={fetchMore}
                  className="px-5 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700 active:scale-95 transition-all"
                  style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                >
                  AI से और शब्द लाएं
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
