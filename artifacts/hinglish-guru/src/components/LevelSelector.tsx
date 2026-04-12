import { useProgress } from "@/hooks/useProgress";
import { levels, phoneticEntries } from "@/data/content";

interface LevelSelectorProps {
  currentLevel: 1 | 2 | 3 | 4;
  onSelectLevel: (level: 1 | 2 | 3 | 4) => void;
}

const levelConfig = [
  {
    id: 1,
    name: "उच्चारण (Phonetics)",
    desc: "अ, आ, क, ख, ग, घ, च...",
    color: "bg-orange-500",
    border: "border-orange-400",
    bar: "bg-orange-500",
    isPhonetics: true,
  },
  {
    id: 2,
    name: "शब्द (Words)",
    desc: "रोज़मर्रा के ज़रूरी शब्द",
    color: "bg-blue-600",
    border: "border-blue-500",
    bar: "bg-blue-600",
    isPhonetics: false,
  },
  {
    id: 3,
    name: "वाक्यांश (Phrases)",
    desc: "छोटे आम वाक्यांश",
    color: "bg-indigo-600",
    border: "border-indigo-500",
    bar: "bg-indigo-600",
    isPhonetics: false,
  },
  {
    id: 4,
    name: "पूरे वाक्य (Sentences)",
    desc: "चैट के पूरे वाक्य",
    color: "bg-violet-700",
    border: "border-violet-600",
    bar: "bg-violet-700",
    isPhonetics: false,
  },
];

export function LevelSelector({ currentLevel, onSelectLevel }: LevelSelectorProps) {
  const { isPracticed } = useProgress();

  return (
    <div className="flex flex-col gap-3 w-full">
      {levelConfig.map((level) => {
        const isActive = currentLevel === level.id;

        let practicedCount = 0;
        let total = 0;
        let unlimited = false;

        if (level.isPhonetics) {
          total = phoneticEntries.length;
          practicedCount = phoneticEntries.filter(e => isPracticed(e.id)).length;
        } else {
          const lvl = levels.find(l => l.id === level.id);
          total = lvl?.items.length ?? 0;
          practicedCount = lvl?.items.filter(item => isPracticed(item.id)).length ?? 0;
          unlimited = true;
        }

        return (
          <button
            key={level.id}
            onClick={() => onSelectLevel(level.id as 1 | 2 | 3 | 4)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200
              ${isActive
                ? `${level.border} bg-white shadow-md`
                : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-bold text-sm flex-shrink-0 ${level.color}`}>
                  {level.id}
                </span>
                <div className="min-w-0">
                  <p
                    className="text-sm font-bold text-gray-900 truncate"
                    style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                  >
                    {level.name}
                  </p>
                  <p
                    className="text-xs text-gray-500"
                    style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                  >
                    {level.desc}
                  </p>
                </div>
              </div>
              <div className="text-right ml-3 flex-shrink-0">
                <span className="text-base font-bold text-green-700">{practicedCount}</span>
                <span className="text-xs text-gray-400">/{total}{unlimited ? "+" : ""}</span>
              </div>
            </div>
            {practicedCount > 0 && (
              <div className="mt-2 ml-11">
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${level.bar}`}
                    style={{ width: `${Math.min((practicedCount / total) * 100, 100)}%` }}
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
