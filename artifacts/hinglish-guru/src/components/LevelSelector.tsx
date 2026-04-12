import { levels } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";

interface LevelSelectorProps {
  currentLevel: 1 | 2 | 3;
  onSelectLevel: (level: 1 | 2 | 3) => void;
}

const levelColors: Record<number, string> = {
  1: "bg-blue-600",
  2: "bg-indigo-600",
  3: "bg-violet-700",
};

const levelBorderColors: Record<number, string> = {
  1: "border-blue-500",
  2: "border-indigo-500",
  3: "border-violet-600",
};

const levelProgressColors: Record<number, string> = {
  1: "bg-blue-600",
  2: "bg-indigo-600",
  3: "bg-violet-700",
};

export function LevelSelector({ currentLevel, onSelectLevel }: LevelSelectorProps) {
  const { isPracticed } = useProgress();

  return (
    <div className="flex flex-col gap-3 w-full">
      {levels.map((level) => {
        const practicedCount = level.items.filter((item) => isPracticed(item.id)).length;
        const isActive = currentLevel === level.id;

        return (
          <button
            key={level.id}
            onClick={() => onSelectLevel(level.id as 1 | 2 | 3)}
            className={`
              w-full text-left p-4 rounded-xl border-2 transition-all duration-200
              ${isActive
                ? `${levelBorderColors[level.id]} bg-white shadow-md`
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-bold text-base flex-shrink-0 ${levelColors[level.id]}`}
                >
                  {level.id}
                </span>
                <div className="min-w-0">
                  <p className="text-base font-bold text-gray-900 truncate">{level.name}</p>
                  <p className="text-sm text-gray-500">{level.description}</p>
                </div>
              </div>
              <div className="text-right ml-3 flex-shrink-0">
                <span className="text-lg font-bold text-green-700">{practicedCount}</span>
                <span className="text-sm text-gray-400">/{level.items.length}+</span>
              </div>
            </div>
            {practicedCount > 0 && (
              <div className="mt-2 ml-11">
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${levelProgressColors[level.id]}`}
                    style={{ width: `${Math.min((practicedCount / level.items.length) * 100, 100)}%` }}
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
