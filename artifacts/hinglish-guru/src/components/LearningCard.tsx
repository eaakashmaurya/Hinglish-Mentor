import { CheckCircle2, Circle } from "lucide-react";
import type { LearningItem } from "@/data/content";

interface LearningCardProps {
  item: LearningItem;
  itemNumber: number;
  total: number;
  isPracticed: boolean;
  onTogglePracticed: () => void;
  onNext: () => void;
  onBack: () => void;
  canGoBack: boolean;
  canGoNext: boolean;
}

export function LearningCard({
  item,
  itemNumber,
  total,
  isPracticed,
  onTogglePracticed,
  onNext,
  onBack,
  canGoBack,
  canGoNext,
}: LearningCardProps) {
  const isAiGenerated = item.id.startsWith("ai-");

  return (
    <div className="flex flex-col items-center w-full">
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-3 w-full">
        <span className="text-sm font-medium text-gray-500">{itemNumber} / {total}</span>
        {isAiGenerated && (
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">AI</span>
        )}
        <div className="flex-1 bg-gray-200 rounded-full h-1.5 mx-2">
          <div
            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(itemNumber / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Main card */}
      <div className="w-full bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col items-center gap-3">
        {/* Hinglish text */}
        <p className="text-3xl font-bold text-blue-900 text-center leading-tight">
          {item.hinglish}
        </p>

        {/* Devanagari */}
        <p className="text-2xl text-gray-500 text-center" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
          {item.devanagari}
        </p>

        {/* Divider */}
        <div className="w-12 h-0.5 bg-blue-100 rounded-full" />

        {/* English translation */}
        <p className="text-lg text-gray-700 font-semibold text-center leading-snug">
          {item.english}
        </p>

        {/* Pronunciation hint if available */}
        {item.pronunciation && (
          <p className="text-xs text-gray-400 italic text-center">Say it: {item.pronunciation}</p>
        )}

        {/* Practiced toggle */}
        <button
          onClick={onTogglePracticed}
          aria-label={isPracticed ? "Mark as not practiced" : "Mark as practiced"}
          className={`
            flex items-center gap-2 px-5 py-3 rounded-xl text-base font-semibold border-2 transition-all duration-200 w-full justify-center mt-1
            ${isPracticed
              ? "bg-green-100 text-green-800 border-green-400"
              : "bg-gray-50 text-gray-600 border-gray-300 hover:bg-gray-100 active:scale-95"
            }
          `}
        >
          {isPracticed ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5 text-gray-400" />
          )}
          {isPracticed ? "Practiced!" : "Mark as Practiced"}
        </button>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3 mt-4 w-full">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className={`
            flex-1 py-3.5 rounded-xl text-base font-bold border-2 transition-all duration-200
            ${canGoBack
              ? "bg-white text-blue-900 border-blue-300 hover:bg-blue-50 active:scale-95"
              : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
            }
          `}
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!canGoNext}
          className={`
            flex-1 py-3.5 rounded-xl text-base font-bold border-2 transition-all duration-200
            ${canGoNext
              ? "bg-blue-700 text-white border-blue-700 hover:bg-blue-800 active:scale-95"
              : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
            }
          `}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
