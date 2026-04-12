import { parsePhrasePhonemes } from "@/utils/phonemeParser";

interface PhoneticBreakdownProps {
  hinglish: string;
  devanagari: string;
  accentColor?: string; // tailwind bg class for phoneme boxes
}

export function PhoneticBreakdown({
  hinglish,
  devanagari,
  accentColor = "bg-blue-50 border-blue-200 text-blue-700",
}: PhoneticBreakdownProps) {
  const words = parsePhrasePhonemes(hinglish);

  if (words.length === 0 || words.every((w) => w.phonemes.length <= 1)) return null;

  return (
    <div className="w-full mt-2">
      {/* Label */}
      <p
        className="text-xs text-center text-gray-400 font-semibold uppercase tracking-widest mb-2"
        style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
      >
        ध्वनि विश्लेषण
      </p>

      {/* Phoneme rows per word */}
      <div className="flex flex-col gap-2">
        {words.map(({ word, phonemes }, wi) => (
          <div key={wi} className="flex flex-col items-center gap-1">
            {/* Word label for multi-word phrases */}
            {words.length > 1 && (
              <p className="text-xs font-bold text-gray-500">{word}</p>
            )}

            {/* Phoneme boxes */}
            <div className="flex items-center flex-wrap justify-center gap-1">
              {phonemes.map((p, pi) => (
                <div key={pi} className="flex items-center gap-1">
                  {pi > 0 && (
                    <span className="text-gray-400 font-bold text-sm select-none">+</span>
                  )}
                  <div
                    className={`flex flex-col items-center border rounded-lg px-2 py-1 min-w-[38px] ${accentColor}`}
                  >
                    {/* Roman — what they're learning */}
                    <span className="text-xs font-extrabold leading-tight">{p.roman}</span>
                    {/* Devanagari — what they know */}
                    <span
                      className="text-base font-bold leading-tight text-gray-700"
                      style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                    >
                      {p.devanagari}
                    </span>
                  </div>
                </div>
              ))}

              {/* Result */}
              <span className="text-gray-400 font-bold text-sm mx-1 select-none">=</span>
              <span
                className="text-xl font-extrabold text-gray-800"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
              >
                {/* Show per-word devanagari for multi-word phrases — take word index */}
                {words.length === 1
                  ? devanagari
                  : devanagari.split(/\s+/)[wi] ?? ""}
              </span>
            </div>
          </div>
        ))}

        {/* Full phrase result for multi-word */}
        {words.length > 1 && (
          <div className="flex justify-center mt-1">
            <span
              className="text-base font-bold text-gray-500 mr-1"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              पूरा:
            </span>
            <span
              className="text-base font-bold text-gray-800"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              {devanagari}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
