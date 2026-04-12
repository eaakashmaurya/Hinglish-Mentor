import { levels } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";

interface LevelSelectorProps {
  currentLevel: 1 | 2 | 3;
  onSelectLevel: (level: 1 | 2 | 3) => void;
}

const levelColors: Record<number, string> = {
  1: "bg-blue-600 hover:bg-blue-700",
  2: "bg-indigo-600 hover:bg-indigo-700",
  3: "bg-violet-700 hover:bg-violet-800",
};

const levelBorderColors: Record<number, string> = {
  1: "border-blue-600",
  2: "border-indigo-600",
  3: "border-violet-700",
};

export function LevelSelector({ currentLevel, onSelectLevel }: LevelSelectorProps) {
  const { isPracticed } = useProgress();

  return (
    <div className="flex flex-col gap-4 w-full">
      {levels.map((level) => {
        const practicedCount = level.items.filter((item) => isPracticed(item.id)).length;
        const isActive = currentLevel === level.id;

        return (
          <button
            key={level.id}
            onClick={() => onSelectLevel(level.id as 1 | 2 | 3)}
            className={`
              w-full text-left p-5 rounded-2xl border-4 transition-all duration-200
              ${isActive
                ? `${levelBorderColors[level.id]} bg-white shadow-lg`
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-white font-bold text-lg ${levelColors[level.id]}`}
                  >
                    {level.id}
                  </span>
                  <span className="text-2xl font-bold text-gray-900">{level.name}</span>
                </div>
                <p className="text-xl text-gray-600 ml-12">{level.description}</p>
              </div>
              <div className="text-right ml-4">
                <span className="text-2xl font-bold text-green-700">
                  {practicedCount}
                </span>
                <span className="text-lg text-gray-500">/{level.items.length}</span>
                <p className="text-base text-gray-500">practiced</p>
              </div>
            </div>
            {practicedCount > 0 && (
              <div className="mt-3 ml-12">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${levelColors[level.id]}`}
                    style={{ width: `${(practicedCount / level.items.length) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
