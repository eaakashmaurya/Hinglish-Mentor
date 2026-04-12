import { CheckCircle2, Circle } from "lucide-react";
import type { PhoneticEntry } from "@/data/content";
import { PhoneticBreakdown } from "@/components/PhoneticBreakdown";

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
      {/* Progress */}
      <div className="flex items-center gap-2 mb-3 w-full">
        <span className="text-sm text-gray-500" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
          {entryNumber} / {total}
        </span>
        <div className="flex-1 bg-gray-200 rounded-full h-1.5 mx-2">
          <div
            className="bg-orange-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(entryNumber / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Group label */}
      <p
        className="text-xs font-semibold text-orange-600 uppercase tracking-wider mb-2 w-full text-center"
        style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
      >
        {entry.group}
      </p>

      {/* Main card */}
      <div className="w-full bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        {/* Header: Devanagari → Hinglish */}
        <div className="bg-orange-500 px-5 py-5 text-center">
          <p
            className="text-3xl font-bold text-orange-100 mb-1"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            {entry.soundDevanagari}
          </p>
          <p className="text-xs text-orange-200 mb-3" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
            देवनागरी में
          </p>
          <p className="text-orange-200 text-sm mb-2" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
            हिंग्लिश में ऐसे लिखते हैं ↓
          </p>
          <p className="text-4xl font-extrabold text-white tracking-widest">
            {entry.sound}
          </p>
        </div>

        <div className="p-4 flex flex-col gap-3">
          {/* Description */}
          <p
            className="text-sm text-gray-700 text-center"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            {entry.soundDescription}
          </p>

          {/* Tip */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 flex gap-2 items-start">
            <span className="text-base flex-shrink-0">💡</span>
            <p
              className="text-sm text-amber-800 font-medium"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              {entry.tip}
            </p>
          </div>

          {/* Example words — each with its own phoneme breakdown */}
          <div>
            <p
              className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              उदाहरण शब्द
            </p>
            <div className="flex flex-col gap-2">
              {entry.examples.map((ex, i) => (
                <div
                  key={i}
                  className="bg-orange-50 border border-orange-100 rounded-xl px-3 py-2.5"
                >
                  {/* Word header */}
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-lg font-extrabold text-blue-900">{ex.hinglish}</span>
                    <span
                      className="text-base text-gray-500"
                      style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                    >
                      = {ex.devanagari}
                    </span>
                  </div>
                  {/* Phoneme breakdown */}
                  <PhoneticBreakdown
                    hinglish={ex.hinglish}
                    devanagari={ex.devanagari}
                    accentColor="bg-white border-orange-300 text-orange-700"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Practiced toggle */}
          <button
            onClick={onTogglePracticed}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-base font-semibold border-2 transition-all duration-200 w-full justify-center
              ${isPracticed
                ? "bg-green-100 text-green-800 border-green-400"
                : "bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100 active:scale-95"}`}
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            {isPracticed
              ? <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              : <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
            }
            {isPracticed ? "अभ्यास हो गया ✓" : "अभ्यास किया"}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-4 w-full">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className={`flex-1 py-3.5 rounded-xl text-base font-bold border-2 transition-all duration-200
            ${canGoBack
              ? "bg-white text-orange-700 border-orange-300 hover:bg-orange-50 active:scale-95"
              : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"}`}
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          ← पीछे
        </button>
        <button
          onClick={onNext}
          disabled={!canGoNext}
          className={`flex-1 py-3.5 rounded-xl text-base font-bold border-2 transition-all duration-200
            ${canGoNext
              ? "bg-orange-500 text-white border-orange-500 hover:bg-orange-600 active:scale-95"
              : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"}`}
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          आगे →
        </button>
      </div>
    </div>
  );
}
