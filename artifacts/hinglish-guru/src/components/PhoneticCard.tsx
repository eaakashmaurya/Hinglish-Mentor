import { CheckCircle2, Circle } from "lucide-react";
import type { PhoneticEntry } from "@/data/content";

interface PhoneticCardProps {
  entry: PhoneticEntry;
  entryNumber: number;
  total: number;
  isPracticed: boolean;
  onTogglePracticed: () => void;
  onNext: () => void;
  onBack: () => void;
  canGoBack: boolean;
  canGoNext: boolean;
}

export function PhoneticCard({
  entry,
  entryNumber,
  total,
  isPracticed,
  onTogglePracticed,
  onNext,
  onBack,
  canGoBack,
  canGoNext,
}: PhoneticCardProps) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-3 w-full">
        <span className="text-sm font-medium text-gray-500">{entryNumber} / {total}</span>
        <div className="flex-1 bg-gray-200 rounded-full h-1.5 mx-2">
          <div
            className="bg-orange-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(entryNumber / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Main card */}
      <div className="w-full bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        {/* Sound header */}
        <div className="bg-orange-500 px-5 py-4 text-center">
          <div className="flex items-center justify-center gap-4">
            <div>
              <p className="text-4xl font-extrabold text-white tracking-widest">{entry.sound}</p>
              <p className="text-xs text-orange-200 mt-0.5 uppercase tracking-wider">Romanised</p>
            </div>
            <div className="w-px h-12 bg-orange-300" />
            <div>
              <p className="text-4xl font-bold text-white" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
                {entry.soundDevanagari}
              </p>
              <p className="text-xs text-orange-200 mt-0.5 uppercase tracking-wider">Devanagari</p>
            </div>
          </div>
          <p className="text-sm text-orange-100 mt-2">{entry.soundDescription}</p>
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Tip box */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex gap-2 items-start">
            <span className="text-lg">💡</span>
            <p className="text-sm text-amber-800 font-medium">{entry.tip}</p>
          </div>

          {/* Example words */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Example Words</p>
            <div className="flex flex-col gap-2">
              {entry.examples.map((ex, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 border border-gray-100"
                >
                  <div>
                    <p className="text-base font-bold text-blue-900">{ex.hinglish}</p>
                    <p className="text-sm text-gray-500" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
                      {ex.devanagari}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 font-medium text-right">{ex.english}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Practiced toggle */}
          <button
            onClick={onTogglePracticed}
            aria-label={isPracticed ? "Mark as not practiced" : "Mark as practiced"}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-xl text-base font-semibold border-2 transition-all duration-200 w-full justify-center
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
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3 mt-4 w-full">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className={`
            flex-1 py-3.5 rounded-xl text-base font-bold border-2 transition-all duration-200
            ${canGoBack
              ? "bg-white text-orange-700 border-orange-300 hover:bg-orange-50 active:scale-95"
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
              ? "bg-orange-500 text-white border-orange-500 hover:bg-orange-600 active:scale-95"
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
