import { levels, phoneticEntries } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";

interface LevelSelectorProps {
  currentLevel: 1 | 2 | 3 | 4;
  onSelectLevel: (level: 1 | 2 | 3 | 4) => void;
}

const levelConfig = [
  { id: 1, name: "Shabd (Words)", desc: "Basic everyday words", color: "bg-blue-600", border: "border-blue-500", progress: "bg-blue-600", total: levels.find(l => l.id === 1)?.items.length ?? 20 },
  { id: 2, name: "Vakya-Ang (Phrases)", desc: "Short common phrases", color: "bg-indigo-600", border: "border-indigo-500", progress: "bg-indigo-600", total: levels.find(l => l.id === 2)?.items.length ?? 10 },
  { id: 3, name: "Poora Vakya (Sentences)", desc: "Full chat sentences", color: "bg-violet-700", border: "border-violet-600", progress: "bg-violet-700", total: levels.find(l => l.id === 3)?.items.length ?? 10 },
  { id: 4, name: "Ucharan (Phonetics)", desc: "Sounds: ch, kh, gh, th...", color: "bg-orange-500", border: "border-orange-400", progress: "bg-orange-500", total: phoneticEntries.length },
];

export function LevelSelector({ currentLevel, onSelectLevel }: LevelSelectorProps) {
  const { isPracticed } = useProgress();

  return (
    <div className="flex flex-col gap-3 w-full">
      {levelConfig.map((level) => {
        const isActive = currentLevel === level.id;
        const isUnlimited = level.id <= 3;

        let practicedCount = 0;
        if (level.id <= 3) {
          const lvl = levels.find(l => l.id === level.id);
          practicedCount = lvl?.items.filter(item => isPracticed(item.id)).length ?? 0;
        } else {
          practicedCount = phoneticEntries.filter(e => isPracticed(e.id)).length;
        }

        return (
          <button
            key={level.id}
            onClick={() => onSelectLevel(level.id as 1 | 2 | 3 | 4)}
            className={`
              w-full text-left p-4 rounded-xl border-2 transition-all duration-200
              ${isActive
                ? `${level.border} bg-white shadow-md`
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-bold text-sm flex-shrink-0 ${level.color}`}>
                  {level.id}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">{level.name}</p>
                  <p className="text-xs text-gray-500">{level.desc}</p>
                </div>
              </div>
              <div className="text-right ml-3 flex-shrink-0">
                <span className="text-base font-bold text-green-700">{practicedCount}</span>
                <span className="text-xs text-gray-400">/{level.total}{isUnlimited ? "+" : ""}</span>
              </div>
            </div>
            {practicedCount > 0 && (
              <div className="mt-2 ml-11">
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${level.progress}`}
                    style={{ width: `${Math.min((practicedCount / level.total) * 100, 100)}%` }}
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
