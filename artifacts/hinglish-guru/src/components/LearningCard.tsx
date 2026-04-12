import { Volume2, VolumeX, CheckCircle2, Circle } from "lucide-react";
import type { LearningItem } from "@/data/content";

interface LearningCardProps {
  item: LearningItem;
  itemNumber: number;
  total: number;
  isPracticed: boolean;
  isSpeaking: boolean;
  onSpeak: () => void;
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
  isSpeaking,
  onSpeak,
  onTogglePracticed,
  onNext,
  onBack,
  canGoBack,
  canGoNext,
}: LearningCardProps) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-6 w-full">
        <span className="text-xl font-semibold text-gray-600">{itemNumber} of {total}</span>
        <div className="flex-1 bg-gray-200 rounded-full h-3 mx-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${(itemNumber / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Main card */}
      <div className="w-full bg-white rounded-3xl shadow-xl border-2 border-gray-100 p-8 flex flex-col items-center gap-6">
        {/* Hinglish text */}
        <div className="text-center">
          <p className="text-5xl font-bold text-blue-900 leading-tight mb-3">
            {item.hinglish}
          </p>
          {item.pronunciation && (
            <p className="text-xl text-gray-400 italic">
              ({item.pronunciation})
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="w-24 h-1 bg-blue-200 rounded-full" />

        {/* English translation */}
        <p className="text-3xl text-gray-700 font-semibold text-center leading-snug">
          {item.english}
        </p>

        {/* Speaker button */}
        <button
          onClick={onSpeak}
          aria-label={isSpeaking ? "Stop speaking" : "Listen to pronunciation"}
          className={`
            flex items-center gap-3 px-8 py-5 rounded-2xl text-2xl font-bold transition-all duration-200
            ${isSpeaking
              ? "bg-orange-100 text-orange-700 border-2 border-orange-400"
              : "bg-blue-50 text-blue-700 border-2 border-blue-300 hover:bg-blue-100 active:scale-95"
            }
          `}
        >
          {isSpeaking ? (
            <VolumeX className="w-9 h-9" />
          ) : (
            <Volume2 className="w-9 h-9" />
          )}
          {isSpeaking ? "Playing..." : "Listen"}
        </button>

        {/* Practiced toggle */}
        <button
          onClick={onTogglePracticed}
          aria-label={isPracticed ? "Mark as not practiced" : "Mark as practiced"}
          className={`
            flex items-center gap-3 px-8 py-4 rounded-2xl text-2xl font-semibold border-2 transition-all duration-200
            ${isPracticed
              ? "bg-green-100 text-green-800 border-green-500"
              : "bg-gray-50 text-gray-600 border-gray-300 hover:bg-gray-100"
            }
          `}
        >
          {isPracticed ? (
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          ) : (
            <Circle className="w-8 h-8 text-gray-400" />
          )}
          {isPracticed ? "Practiced!" : "Mark as Practiced"}
        </button>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-6 mt-8 w-full">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className={`
            flex-1 py-5 rounded-2xl text-2xl font-bold border-2 transition-all duration-200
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
            flex-1 py-5 rounded-2xl text-2xl font-bold border-2 transition-all duration-200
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
