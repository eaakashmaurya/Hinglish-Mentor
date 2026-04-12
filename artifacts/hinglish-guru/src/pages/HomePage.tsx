import { LevelSelector } from "@/components/LevelSelector";
import { useProgress } from "@/hooks/useProgress";
import { levels, phoneticEntries } from "@/data/content";

interface HomePageProps {
  onSelectLevel: (level: 1 | 2 | 3 | 4) => void;
  currentLevel: 1 | 2 | 3 | 4;
}

export function HomePage({ onSelectLevel, currentLevel }: HomePageProps) {
  const { isPracticed } = useProgress();
  const totalItems =
    levels.reduce((sum, l) => sum + l.items.length, 0) + phoneticEntries.length;
  const totalPracticed =
    levels.reduce((sum, l) => sum + l.items.filter((item) => isPracticed(item.id)).length, 0) +
    phoneticEntries.filter((e) => isPracticed(e.id)).length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero header */}
      <div className="bg-blue-800 text-white px-5 py-7 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight mb-0.5">Hinglish Guru</h1>
        <p
          className="text-sm text-blue-200"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          हिंग्लिश सीखें — कदम दर कदम
        </p>
        {totalPracticed > 0 && (
          <div
            className="mt-3 inline-flex items-center gap-1.5 bg-blue-700 rounded-full px-4 py-2"
          >
            <span className="text-lg font-bold text-yellow-300">{totalPracticed}</span>
            <span
              className="text-sm text-blue-200"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              में से {totalItems}+ का अभ्यास हो गया
            </span>
          </div>
        )}
      </div>

      {/* Level selection */}
      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full">
        <h2
          className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          अपना स्तर चुनें
        </h2>
        <LevelSelector currentLevel={currentLevel} onSelectLevel={onSelectLevel} />

        {/* Start button */}
        <button
          onClick={() => onSelectLevel(currentLevel)}
          className="mt-4 w-full py-4 bg-blue-700 text-white text-lg font-extrabold rounded-xl hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-md"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          सीखना शुरू करें →
        </button>

        {/* Tips */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3
            className="text-sm font-bold text-blue-900 mb-2"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            कैसे उपयोग करें:
          </h3>
          <ul
            className="space-y-1.5 text-sm text-blue-800"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          >
            <li>१. ऊपर से कोई स्तर चुनें</li>
            <li>२. देवनागरी शब्द देखें, फिर उसका हिंग्लिश रूप पढ़ें</li>
            <li>३. <strong>अभ्यास किया</strong> बटन दबाएँ — प्रगति सेव होती है</li>
            <li>४. <strong>आगे →</strong> दबाएँ — AI से अनंत नए शब्द आते हैं!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
