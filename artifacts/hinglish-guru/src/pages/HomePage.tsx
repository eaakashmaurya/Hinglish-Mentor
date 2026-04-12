import { LevelSelector } from "@/components/LevelSelector";
import { useProgress } from "@/hooks/useProgress";
import { levels } from "@/data/content";

interface HomePageProps {
  onSelectLevel: (level: 1 | 2 | 3) => void;
  currentLevel: 1 | 2 | 3;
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
      <div className="bg-blue-800 text-white px-6 py-10 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-2">Hinglish Guru</h1>
        <p className="text-2xl text-blue-200">Learn Hinglish step by step</p>
        {totalPracticed > 0 && (
          <div className="mt-6 inline-flex items-center gap-2 bg-blue-700 rounded-full px-6 py-3">
            <span className="text-3xl font-bold text-yellow-300">{totalPracticed}</span>
            <span className="text-xl text-blue-200">of {totalItems} words practiced</span>
          </div>
        )}
      </div>

      {/* Level selection */}
      <div className="flex-1 px-5 py-8 max-w-2xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Choose your level</h2>
        <LevelSelector currentLevel={currentLevel} onSelectLevel={onSelectLevel} />

        {/* Start button */}
        <button
          onClick={() => onSelectLevel(currentLevel)}
          className="mt-8 w-full py-6 bg-blue-700 text-white text-3xl font-extrabold rounded-2xl hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-lg"
        >
          Start Learning →
        </button>

        {/* Tips */}
        <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-blue-900 mb-3">How to use:</h3>
          <ul className="space-y-2 text-xl text-blue-800">
            <li>1. Pick a level above</li>
            <li>2. Tap <strong>Listen</strong> to hear the word spoken aloud</li>
            <li>3. Tap <strong>Mark as Practiced</strong> to track your progress</li>
            <li>4. Use <strong>Next</strong> and <strong>Back</strong> to move between words</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
