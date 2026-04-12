import { useState } from "react";
import { levels } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";
import { useSpeech } from "@/hooks/useSpeech";
import { LearningCard } from "@/components/LearningCard";
import { CompletionBanner } from "@/components/CompletionBanner";

interface LearnPageProps {
  levelId: 1 | 2 | 3;
  onBack: () => void;
}

export function LearnPage({ levelId, onBack }: LearnPageProps) {
  const level = levels.find((l) => l.id === levelId)!;
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isPracticed, togglePracticed, resetLevel } = useProgress();
  const { speak, speaking, activeId } = useSpeech();

  const currentItem = level.items[currentIndex];
  const isAtEnd = currentIndex === level.items.length - 1;
  const practicedCount = level.items.filter((item) => isPracticed(item.id)).length;

  const handleNext = () => {
    if (currentIndex < level.items.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleRestart = () => {
    resetLevel(level.items.map((i) => i.id));
    setCurrentIndex(0);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-200 px-6 py-5 flex items-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-700 text-2xl font-bold hover:text-blue-900 transition-colors"
        >
          ← Home
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-2xl font-bold text-gray-900">{level.name}</h1>
          <p className="text-lg text-gray-500">{level.description}</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-green-700">{practicedCount}</span>
          <span className="text-lg text-gray-500">/{level.items.length}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-5 py-8 max-w-2xl mx-auto w-full">
        {isAtEnd && currentIndex === level.items.length - 1 ? (
          <>
            <LearningCard
              item={currentItem}
              itemNumber={currentIndex + 1}
              total={level.items.length}
              isPracticed={isPracticed(currentItem.id)}
              isSpeaking={speaking && activeId === currentItem.id}
              onSpeak={() => speak(currentItem.hinglish, currentItem.id)}
              onTogglePracticed={() => togglePracticed(currentItem.id)}
              onNext={handleNext}
              onBack={handleBack}
              canGoBack={currentIndex > 0}
              canGoNext={false}
            />
            <div className="mt-8 w-full">
              <CompletionBanner
                levelName={level.name}
                total={level.items.length}
                practiced={practicedCount}
                onRestart={handleRestart}
              />
            </div>
          </>
        ) : (
          <LearningCard
            item={currentItem}
            itemNumber={currentIndex + 1}
            total={level.items.length}
            isPracticed={isPracticed(currentItem.id)}
            isSpeaking={speaking && activeId === currentItem.id}
            onSpeak={() => speak(currentItem.hinglish, currentItem.id)}
            onTogglePracticed={() => togglePracticed(currentItem.id)}
            onNext={handleNext}
            onBack={handleBack}
            canGoBack={currentIndex > 0}
            canGoNext={currentIndex < level.items.length - 1}
          />
        )}
      </div>
    </div>
  );
}
