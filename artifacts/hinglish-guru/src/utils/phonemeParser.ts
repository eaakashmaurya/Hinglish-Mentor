export interface Phoneme {
  roman: string;
  devanagari: string;
}

// Order matters — longest matches first
const PHONEME_MAP: [string, string][] = [
  // 3-letter
  ["CHH", "छ"],
  // 2-letter vowels
  ["AA", "आ"],
  ["EE", "ई"],
  ["OO", "ऊ"],
  ["AI", "ऐ"],
  ["AU", "औ"],
  ["AW", "औ"],
  // 2-letter consonants
  ["KH", "ख"],
  ["GH", "घ"],
  ["CH", "च"],
  ["JH", "झ"],
  ["TH", "थ"],
  ["DH", "ध"],
  ["BH", "भ"],
  ["PH", "फ"],
  ["SH", "श"],
  // 1-letter consonants
  ["K", "क"],
  ["G", "ग"],
  ["J", "ज"],
  ["T", "त"],
  ["D", "द"],
  ["N", "न"],
  ["P", "प"],
  ["B", "ब"],
  ["M", "म"],
  ["Y", "य"],
  ["R", "र"],
  ["L", "ल"],
  ["V", "व"],
  ["W", "व"],
  ["F", "फ"],
  ["Z", "ज़"],
  ["S", "स"],
  ["H", "ह"],
  // 1-letter vowels
  ["A", "अ"],
  ["I", "इ"],
  ["U", "उ"],
  ["E", "ए"],
  ["O", "ओ"],
];

export function parsePhonemes(word: string): Phoneme[] {
  const upper = word.toUpperCase();
  const result: Phoneme[] = [];
  let i = 0;

  while (i < upper.length) {
    if (!/[A-Z]/.test(upper[i])) {
      i++;
      continue;
    }

    let matched = false;
    for (const [roman, devanagari] of PHONEME_MAP) {
      if (upper.startsWith(roman, i)) {
        result.push({ roman, devanagari });
        i += roman.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      i++;
    }
  }

  return result;
}

/** Split a phrase into words and parse each word's phonemes */
export function parsePhrasePhonemes(phrase: string): { word: string; phonemes: Phoneme[] }[] {
  // Split on spaces/punctuation, keep actual word tokens
  const tokens = phrase.split(/([^A-Za-z]+)/).filter(Boolean);
  const result: { word: string; phonemes: Phoneme[] }[] = [];

  for (const token of tokens) {
    if (/[A-Za-z]/.test(token)) {
      const phonemes = parsePhonemes(token);
      if (phonemes.length > 0) {
        result.push({ word: token, phonemes });
      }
    }
  }

  return result;
}
