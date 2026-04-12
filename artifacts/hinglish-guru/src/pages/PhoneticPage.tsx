import { useState } from "react";
import { phoneticEntries } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";
import { PhoneticCard } from "@/components/PhoneticCard";

interface PhoneticPageProps {
  onBack: () => void;
}

export function PhoneticPage({ onBack }: PhoneticPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isPracticed, togglePracticed } = useProgress();

  const entry = phoneticEntries[currentIndex];
  const practicedCount = phoneticEntries.filter((e) => isPracticed(e.id)).length;

  const handleNext = () => {
    if (currentIndex < phoneticEntries.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-orange-600 text-base font-semibold hover:text-orange-800 transition-colors"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          ← होम
        </button>
        <div className="flex-1 text-center">
          <h1
            className="text-base font-bold text-gray-900"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            उच्चारण (Phonetics)
          </h1>
        </div>
        <div className="text-right">
          <span className="text-base font-bold text-green-700">{practicedCount}</span>
          <span className="text-sm text-gray-400">/{phoneticEntries.length}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-4 py-5 max-w-lg mx-auto w-full">
        <PhoneticCard
          entry={entry}
          entryNumber={currentIndex + 1}
          total={phoneticEntries.length}
          isPracticed={isPracticed(entry.id)}
          onTogglePracticed={() => togglePracticed(entry.id)}
          onNext={handleNext}
          onBack={handleBack}
          canGoBack={currentIndex > 0}
          canGoNext={currentIndex < phoneticEntries.length - 1}
        />

        {currentIndex === phoneticEntries.length - 1 && (
          <div className="mt-6 w-full bg-green-50 border border-green-300 rounded-xl p-4 text-center">
            <p className="text-2xl mb-1">🎉</p>
            <p
              className="text-base font-bold text-green-800"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              शाबाश! सभी ध्वनियाँ पूरी हो गईं!
            </p>
            <p
              className="text-sm text-green-700"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              आपने सभी {phoneticEntries.length} हिंग्लिश ध्वनियाँ सीख लीं।
            </p>
            <button
              onClick={() => setCurrentIndex(0)}
              className="mt-3 px-4 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 active:scale-95 transition-all"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              फिर से अभ्यास करें
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
