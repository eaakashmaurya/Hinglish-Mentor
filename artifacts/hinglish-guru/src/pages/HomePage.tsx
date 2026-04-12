import { LevelSelector } from "@/components/LevelSelector";
import { useProgress } from "@/hooks/useProgress";
import { levels } from "@/data/content";

interface HomePageProps {
  onSelectLevel: (level: 1 | 2 | 3 | 4) => void;
  currentLevel: 1 | 2 | 3 | 4;
}

export function HomePage({ onSelectLevel, currentLevel }: HomePageProps) {
  const { isPracticed } = useProgress();
  const totalItems = levels.reduce((sum, l) => sum + l.items.length, 0);
  const totalPracticed = levels.reduce(
    (sum, l) => sum + l.items.filter((item) => isPracticed(item.id)).length,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero header */}
      <div className="bg-blue-800 text-white px-5 py-7 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight mb-0.5">Hinglish Guru</h1>
        <p className="text-sm text-blue-200">Learn Hinglish step by step</p>
        {totalPracticed > 0 && (
          <div className="mt-3 inline-flex items-center gap-1.5 bg-blue-700 rounded-full px-4 py-2">
            <span className="text-lg font-bold text-yellow-300">{totalPracticed}</span>
            <span className="text-sm text-blue-200">of {totalItems}+ words practiced</span>
          </div>
        )}
      </div>

      {/* Level selection */}
      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full">
        <h2 className="text-base font-bold text-gray-700 mb-3 uppercase tracking-wider">Choose your level</h2>
        <LevelSelector currentLevel={currentLevel} onSelectLevel={onSelectLevel} />

        {/* Start button */}
        <button
          onClick={() => onSelectLevel(currentLevel)}
          className="mt-4 w-full py-4 bg-blue-700 text-white text-lg font-extrabold rounded-xl hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-md"
        >
          Start Learning →
        </button>

        {/* Tips */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-blue-900 mb-2">How to use:</h3>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>1. Pick a level above</li>
            <li>2. Read the Hinglish word and its Devanagari script</li>
            <li>3. Tap <strong>Mark as Practiced</strong> to track progress</li>
            <li>4. Use <strong>Next</strong> to keep going — AI generates unlimited content!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
