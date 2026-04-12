import { Volume2, VolumeX, CheckCircle2, Circle, Loader2 } from "lucide-react";
import type { LearningItem } from "@/data/content";

interface LearningCardProps {
  item: LearningItem;
  itemNumber: number;
  total: number;
  isPracticed: boolean;
  isSpeaking: boolean;
  isSpeechLoading: boolean;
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
  isSpeechLoading,
  onSpeak,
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
      <div className="flex items-center gap-2 mb-4 w-full">
        <span className="text-base font-medium text-gray-500">{itemNumber} / {total}</span>
        {isAiGenerated && (
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">AI Generated</span>
        )}
        <div className="flex-1 bg-gray-200 rounded-full h-2 mx-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(itemNumber / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Main card */}
      <div className="w-full bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col items-center gap-4">
        {/* Hinglish text */}
        <div className="text-center">
          <p className="text-3xl sm:text-4xl font-bold text-blue-900 leading-tight mb-1">
            {item.hinglish}
          </p>
          {item.pronunciation && (
            <p className="text-sm text-gray-400 italic">
              ({item.pronunciation})
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="w-16 h-0.5 bg-blue-200 rounded-full" />

        {/* English translation */}
        <p className="text-xl sm:text-2xl text-gray-700 font-semibold text-center leading-snug">
          {item.english}
        </p>

        {/* Speaker button */}
        <button
          onClick={onSpeak}
          disabled={isSpeechLoading}
          aria-label={isSpeaking ? "Stop speaking" : "Listen to pronunciation"}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-200 w-full justify-center
            ${isSpeaking
              ? "bg-orange-100 text-orange-700 border-2 border-orange-400"
              : isSpeechLoading
              ? "bg-gray-100 text-gray-400 border-2 border-gray-200 cursor-wait"
              : "bg-blue-50 text-blue-700 border-2 border-blue-300 hover:bg-blue-100 active:scale-95"
            }
          `}
        >
          {isSpeechLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : isSpeaking ? (
            <VolumeX className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
          {isSpeechLoading ? "Loading..." : isSpeaking ? "Playing..." : "Listen"}
        </button>

        {/* Practiced toggle */}
        <button
          onClick={onTogglePracticed}
          aria-label={isPracticed ? "Mark as not practiced" : "Mark as practiced"}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-xl text-lg font-semibold border-2 transition-all duration-200 w-full justify-center
            ${isPracticed
              ? "bg-green-100 text-green-800 border-green-500"
              : "bg-gray-50 text-gray-600 border-gray-300 hover:bg-gray-100"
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
      <div className="flex gap-3 mt-5 w-full">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className={`
            flex-1 py-4 rounded-xl text-lg font-bold border-2 transition-all duration-200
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
            flex-1 py-4 rounded-xl text-lg font-bold border-2 transition-all duration-200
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
