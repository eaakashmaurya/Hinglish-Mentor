interface CompletionBannerProps {
  levelName: string;
  total: number;
  practiced: number;
  onRestart: () => void;
}

export function CompletionBanner({ levelName, total, practiced, onRestart }: CompletionBannerProps) {
  const allDone = practiced === total;

  return (
    <div className={`w-full rounded-3xl p-8 text-center border-2 ${allDone ? "bg-green-50 border-green-400" : "bg-yellow-50 border-yellow-400"}`}>
      <p className="text-5xl mb-4">{allDone ? "🎉" : "📚"}</p>
      <h2 className="text-3xl font-bold text-gray-900 mb-3">
        {allDone ? "Shabash! (Well done!)" : "Great Progress!"}
      </h2>
      <p className="text-2xl text-gray-700 mb-6">
        {allDone
          ? `You practiced all ${total} items in ${levelName}!`
          : `You practiced ${practiced} out of ${total} items.`}
      </p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-blue-700 text-white text-2xl font-bold rounded-2xl hover:bg-blue-800 active:scale-95 transition-all duration-200"
      >
        Practice Again
      </button>
    </div>
  );
}
