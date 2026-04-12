export interface LearningItem {
  id: string;
  hinglish: string;
  devanagari: string;
  english: string;
  pronunciation?: string;
}

export interface Level {
  id: 2 | 3 | 4;
  name: string;
  description: string;
  items: LearningItem[];
}

export interface PhoneticExample {
  hinglish: string;
  devanagari: string;
}

export interface PhoneticEntry {
  id: string;
  group: string;
  sound: string;
  soundDevanagari: string;
  soundDescription: string;
  tip: string;
  examples: PhoneticExample[];
}

// Level 1 = Phonetics (handled separately)
// Level 2 = Words, Level 3 = Phrases, Level 4 = Sentences
export const levels: Level[] = [
  {
    id: 2,
    name: "शब्द (Words)",
    description: "रोज़मर्रा के ज़रूरी शब्द",
    items: [
      { id: "w1",  hinglish: "Khana",   devanagari: "खाना",        english: "Food" },
      { id: "w2",  hinglish: "Pani",    devanagari: "पानी",        english: "Water" },
      { id: "w3",  hinglish: "Ghar",    devanagari: "घर",          english: "Home" },
      { id: "w4",  hinglish: "Beta",    devanagari: "बेटा",        english: "Son" },
      { id: "w5",  hinglish: "Beti",    devanagari: "बेटी",        english: "Daughter" },
      { id: "w6",  hinglish: "Acha",    devanagari: "अच्छा",       english: "Good" },
      { id: "w7",  hinglish: "Nahi",    devanagari: "नहीं",        english: "No" },
      { id: "w8",  hinglish: "Haan",    devanagari: "हाँ",         english: "Yes" },
      { id: "w9",  hinglish: "Chai",    devanagari: "चाय",         english: "Tea" },
      { id: "w10", hinglish: "Dawa",    devanagari: "दवा",         english: "Medicine" },
      { id: "w11", hinglish: "Neend",   devanagari: "नींद",        english: "Sleep" },
      { id: "w12", hinglish: "Kal",     devanagari: "कल",          english: "Tomorrow" },
      { id: "w13", hinglish: "Abhi",    devanagari: "अभी",         english: "Right now" },
      { id: "w14", hinglish: "Pyaar",   devanagari: "प्यार",       english: "Love" },
      { id: "w15", hinglish: "Paisa",   devanagari: "पैसा",        english: "Money" },
      { id: "w16", hinglish: "Kaam",    devanagari: "काम",         english: "Work" },
      { id: "w17", hinglish: "Aaram",   devanagari: "आराम",        english: "Rest" },
      { id: "w18", hinglish: "Baccha",  devanagari: "बच्चा",       english: "Child" },
      { id: "w19", hinglish: "Dost",    devanagari: "दोस्त",       english: "Friend" },
      { id: "w20", hinglish: "Raat",    devanagari: "रात",         english: "Night" },
    ],
  },
  {
    id: 3,
    name: "वाक्यांश (Phrases)",
    description: "छोटे आम वाक्यांश",
    items: [
      { id: "p1",  hinglish: "Kya hua?",            devanagari: "क्या हुआ?",            english: "What happened?" },
      { id: "p2",  hinglish: "Thik hai",             devanagari: "ठीक है",               english: "It's okay" },
      { id: "p3",  hinglish: "Kahan ho?",            devanagari: "कहाँ हो?",             english: "Where are you?" },
      { id: "p4",  hinglish: "Aa jao",               devanagari: "आ जाओ",                english: "Please come" },
      { id: "p5",  hinglish: "Khana khao",           devanagari: "खाना खाओ",             english: "Eat your food" },
      { id: "p6",  hinglish: "Neend aa rahi hai",    devanagari: "नींद आ रही है",        english: "Feeling sleepy" },
      { id: "p7",  hinglish: "Kal milte hain",       devanagari: "कल मिलते हैं",         english: "Meet tomorrow" },
      { id: "p8",  hinglish: "Bohot badhiya!",       devanagari: "बहुत बढ़िया!",          english: "Very good!" },
      { id: "p9",  hinglish: "Suno zara",            devanagari: "सुनो ज़रा",             english: "Listen a moment" },
      { id: "p10", hinglish: "Koi baat nahi",        devanagari: "कोई बात नहीं",         english: "No problem" },
    ],
  },
  {
    id: 4,
    name: "पूरे वाक्य (Sentences)",
    description: "चैट के पूरे वाक्य",
    items: [
      { id: "s1",  hinglish: "Main thik hoon, aap kaise ho?",               devanagari: "मैं ठीक हूँ, आप कैसे हो?",                  english: "I am fine, how are you?" },
      { id: "s2",  hinglish: "Khana kha liya?",                             devanagari: "खाना खा लिया?",                               english: "Have you eaten?" },
      { id: "s3",  hinglish: "Aaj kya plan hai?",                           devanagari: "आज क्या प्लान है?",                           english: "What is the plan today?" },
      { id: "s4",  hinglish: "Mujhe tumse baat karni thi",                  devanagari: "मुझे तुमसे बात करनी थी",                      english: "I wanted to talk to you" },
      { id: "s5",  hinglish: "Kab ghar aa rahe ho?",                        devanagari: "कब घर आ रहे हो?",                             english: "When are you coming home?" },
      { id: "s6",  hinglish: "Bahut time ho gaya, kahan the?",              devanagari: "बहुत टाइम हो गया, कहाँ थे?",                 english: "Long time, where were you?" },
      { id: "s7",  hinglish: "Aaj dinner mein kya banaaon?",                devanagari: "आज डिनर में क्या बनाऊँ?",                     english: "What to make for dinner?" },
      { id: "s8",  hinglish: "Video call karo na, bahut yaad aa rahi hai",  devanagari: "वीडियो कॉल करो ना, बहुत याद आ रही है",       english: "Please video call, I miss you" },
      { id: "s9",  hinglish: "Dawai khana mat bhoolo",                      devanagari: "दवाई खाना मत भूलो",                           english: "Don't forget medicine" },
      { id: "s10", hinglish: "Raat ko thoda aaram karo, subah baat karte hain", devanagari: "रात को थोड़ा आराम करो, सुबह बात करते हैं", english: "Rest tonight, talk morning" },
    ],
  },
];

// ─── COMPLETE PHONETICS ────────────────────────────────────────────────────
// Grouped into: स्वर | संयुक्त व्यंजन | मूल व्यंजन
export const phoneticEntries: PhoneticEntry[] = [

  // ── GROUP 1: स्वर (Vowels) ─────────────────────────────────────────────
  {
    id: "ph-a",
    group: "स्वर (Vowels)",
    sound: "A",
    soundDevanagari: "अ",
    soundDescription: "सबसे छोटी स्वर ध्वनि — 'उ' जैसी हल्की आवाज़",
    tip: "मुँह हल्का खोलें, आवाज़ बहुत छोटी और हल्की रखें।",
    examples: [
      { hinglish: "Abhi",   devanagari: "अभी" },
      { hinglish: "Agar",   devanagari: "अगर" },
      { hinglish: "Acha",   devanagari: "अच्छा" },
      { hinglish: "Alag",   devanagari: "अलग" },
    ],
  },
  {
    id: "ph-aa",
    group: "स्वर (Vowels)",
    sound: "AA",
    soundDevanagari: "आ",
    soundDescription: "लम्बी खुली 'आ' की ध्वनि",
    tip: "मुँह पूरा खोलें और आवाज़ को लम्बा खींचें।",
    examples: [
      { hinglish: "Aaj",    devanagari: "आज" },
      { hinglish: "Aap",    devanagari: "आप" },
      { hinglish: "Aaram",  devanagari: "आराम" },
      { hinglish: "Khana",  devanagari: "खाना" },
    ],
  },
  {
    id: "ph-i",
    group: "स्वर (Vowels)",
    sound: "I",
    soundDevanagari: "इ",
    soundDescription: "छोटी 'इ' की ध्वनि",
    tip: "होंठ थोड़े खिंचे हों, आवाज़ छोटी और तेज़।",
    examples: [
      { hinglish: "Idhar",  devanagari: "इधर" },
      { hinglish: "Dil",    devanagari: "दिल" },
      { hinglish: "Bhi",    devanagari: "भी" },
      { hinglish: "Kitna",  devanagari: "कितना" },
    ],
  },
  {
    id: "ph-ee",
    group: "स्वर (Vowels)",
    sound: "EE",
    soundDevanagari: "ई",
    soundDescription: "लम्बी 'ई' की ध्वनि",
    tip: "होंठ खींचें और आवाज़ को लम्बा रखें।",
    examples: [
      { hinglish: "Beti",   devanagari: "बेटी" },
      { hinglish: "Pani",   devanagari: "पानी" },
      { hinglish: "Didi",   devanagari: "दीदी" },
      { hinglish: "Seedhi", devanagari: "सीधी" },
    ],
  },
  {
    id: "ph-u",
    group: "स्वर (Vowels)",
    sound: "U",
    soundDevanagari: "उ",
    soundDescription: "छोटी 'उ' की ध्वनि",
    tip: "होंठ हल्के गोल करें, आवाज़ छोटी।",
    examples: [
      { hinglish: "Unka",   devanagari: "उनका" },
      { hinglish: "Subah",  devanagari: "सुबह" },
      { hinglish: "Sunna",  devanagari: "सुनना" },
      { hinglish: "Kuch",   devanagari: "कुछ" },
    ],
  },
  {
    id: "ph-oo",
    group: "स्वर (Vowels)",
    sound: "OO",
    soundDevanagari: "ऊ",
    soundDescription: "लम्बी 'ऊ' की ध्वनि",
    tip: "होंठ पूरे गोल करें और आवाज़ लम्बी रखें।",
    examples: [
      { hinglish: "Phool",  devanagari: "फूल" },
      { hinglish: "Doori",  devanagari: "दूरी" },
      { hinglish: "Pooja",  devanagari: "पूजा" },
      { hinglish: "Bhook",  devanagari: "भूख" },
    ],
  },
  {
    id: "ph-e",
    group: "स्वर (Vowels)",
    sound: "E",
    soundDevanagari: "ए",
    soundDescription: "'ए' की ध्वनि — 'a' जैसी खुली आवाज़",
    tip: "मुँह थोड़ा खोलें, आवाज़ सीधी और साफ़।",
    examples: [
      { hinglish: "Ek",     devanagari: "एक" },
      { hinglish: "Beta",   devanagari: "बेटा" },
      { hinglish: "Dena",   devanagari: "देना" },
      { hinglish: "Neta",   devanagari: "नेता" },
    ],
  },
  {
    id: "ph-ai",
    group: "स्वर (Vowels)",
    sound: "AI",
    soundDevanagari: "ऐ",
    soundDescription: "'ऐ' की ध्वनि — 'ay' जैसी खुली चौड़ी आवाज़",
    tip: "मुँह चौड़ा खोलें, होंठ थोड़े खिंचे।",
    examples: [
      { hinglish: "Aisa",    devanagari: "ऐसा" },
      { hinglish: "Paisa",   devanagari: "पैसा" },
      { hinglish: "Kaise",   devanagari: "कैसे" },
      { hinglish: "Baithna", devanagari: "बैठना" },
    ],
  },
  {
    id: "ph-o",
    group: "स्वर (Vowels)",
    sound: "O",
    soundDevanagari: "ओ",
    soundDescription: "'ओ' की ध्वनि — गोल और बंद",
    tip: "होंठ गोल करें, आवाज़ गोलाई में निकलनी चाहिए।",
    examples: [
      { hinglish: "Rona",   devanagari: "रोना" },
      { hinglish: "Socha",  devanagari: "सोचा" },
      { hinglish: "Kholo",  devanagari: "खोलो" },
      { hinglish: "Dono",   devanagari: "दोनों" },
    ],
  },
  {
    id: "ph-au",
    group: "स्वर (Vowels)",
    sound: "AU / AW",
    soundDevanagari: "औ",
    soundDescription: "'औ' की ध्वनि — मुँह खुला फिर गोल",
    tip: "पहले मुँह खोलें फिर होंठ गोल करते हुए बंद करें।",
    examples: [
      { hinglish: "Aur",     devanagari: "और" },
      { hinglish: "Mausam",  devanagari: "मौसम" },
      { hinglish: "Shauk",   devanagari: "शौक" },
      { hinglish: "Paon",    devanagari: "पाँव" },
    ],
  },

  // ── GROUP 2: संयुक्त व्यंजन (Combined Sounds) ─────────────────────────
  {
    id: "ph-kh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "KH",
    soundDevanagari: "ख",
    soundDescription: "गले से निकलने वाली भारी 'ख' — 'क' + हवा",
    tip: "गले में हल्की खरखराहट के साथ 'क' बोलें।",
    examples: [
      { hinglish: "Khana",   devanagari: "खाना" },
      { hinglish: "Khush",   devanagari: "खुश" },
      { hinglish: "Khel",    devanagari: "खेल" },
      { hinglish: "Khaali",  devanagari: "खाली" },
    ],
  },
  {
    id: "ph-gh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "GH",
    soundDevanagari: "घ",
    soundDescription: "भारी 'घ' — 'ग' + गले से हवा",
    tip: "गले से भारी आवाज़ के साथ 'ग' बोलें।",
    examples: [
      { hinglish: "Ghar",    devanagari: "घर" },
      { hinglish: "Ghee",    devanagari: "घी" },
      { hinglish: "Ghanta",  devanagari: "घंटा" },
      { hinglish: "Ghabrao", devanagari: "घबराओ" },
    ],
  },
  {
    id: "ph-ch",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "CH",
    soundDevanagari: "च",
    soundDescription: "हल्की 'च' — जैसे 'ch' in 'chair'",
    tip: "जीभ की नोक तालू को छुए फिर हल्के से छोड़ें।",
    examples: [
      { hinglish: "Chai",    devanagari: "चाय" },
      { hinglish: "Chalo",   devanagari: "चलो" },
      { hinglish: "Chup",    devanagari: "चुप" },
      { hinglish: "Baccha",  devanagari: "बच्चा" },
    ],
  },
  {
    id: "ph-chh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "CHH",
    soundDevanagari: "छ",
    soundDescription: "भारी 'छ' — 'च' के साथ ज़ोरदार हवा",
    tip: "'च' बोलें और साथ में ज़ोर से हवा छोड़ें।",
    examples: [
      { hinglish: "Chhat",    devanagari: "छत" },
      { hinglish: "Chhaata",  devanagari: "छाता" },
      { hinglish: "Chhota",   devanagari: "छोटा" },
      { hinglish: "Aachha",   devanagari: "अच्छा" },
    ],
  },
  {
    id: "ph-jh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "JH",
    soundDevanagari: "झ",
    soundDescription: "भारी 'झ' — 'ज' + गले से हवा",
    tip: "'ज' बोलें और साथ में गले से हवा छोड़ें।",
    examples: [
      { hinglish: "Jheel",   devanagari: "झील" },
      { hinglish: "Jhooth",  devanagari: "झूठ" },
      { hinglish: "Jhaadu",  devanagari: "झाड़ू" },
      { hinglish: "Jhagda",  devanagari: "झगड़ा" },
    ],
  },
  {
    id: "ph-th",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "TH",
    soundDevanagari: "थ / ठ",
    soundDescription: "'थ' या 'ठ' — English 'th' नहीं, यह एक मज़बूत 'त' की आवाज़ है",
    tip: "English के 'the' जैसी आवाज़ नहीं — यह 'त' + हवा है।",
    examples: [
      { hinglish: "Thik",    devanagari: "ठीक" },
      { hinglish: "Thanda",  devanagari: "ठंडा" },
      { hinglish: "Thoda",   devanagari: "थोड़ा" },
      { hinglish: "Thak",    devanagari: "थक" },
    ],
  },
  {
    id: "ph-dh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "DH",
    soundDevanagari: "ध / ढ",
    soundDescription: "'ध' या 'ढ' — 'द' + हवा की आवाज़",
    tip: "'द' बोलें और साथ में हल्की हवा छोड़ें।",
    examples: [
      { hinglish: "Dhoop",   devanagari: "धूप" },
      { hinglish: "Dhyan",   devanagari: "ध्यान" },
      { hinglish: "Dhol",    devanagari: "ढोल" },
      { hinglish: "Dheere",  devanagari: "धीरे" },
    ],
  },
  {
    id: "ph-bh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "BH",
    soundDevanagari: "भ",
    soundDescription: "भारी 'भ' — 'ब' + हवा की आवाज़",
    tip: "'ब' बोलें और साथ में मुँह से हवा छोड़ें।",
    examples: [
      { hinglish: "Bhai",    devanagari: "भाई" },
      { hinglish: "Bhook",   devanagari: "भूख" },
      { hinglish: "Bahut",   devanagari: "बहुत" },
      { hinglish: "Bheja",   devanagari: "भेजा" },
    ],
  },
  {
    id: "ph-ph",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "PH / F",
    soundDevanagari: "फ",
    soundDescription: "English के 'f' जैसी हल्की हवा की आवाज़",
    tip: "ऊपरी दाँत निचले होंठ को छुएँ और हवा फूँकें।",
    examples: [
      { hinglish: "Phool",   devanagari: "फूल" },
      { hinglish: "Phir",    devanagari: "फिर" },
      { hinglish: "Phark",   devanagari: "फर्क" },
      { hinglish: "Fauji",   devanagari: "फ़ौजी" },
    ],
  },
  {
    id: "ph-sh",
    group: "संयुक्त व्यंजन (Combined Sounds)",
    sound: "SH",
    soundDevanagari: "श",
    soundDescription: "'श' की आवाज़ — जैसे 'sh' in 'shoe'",
    tip: "होंठ थोड़े गोल करें और दाँतों से हवा धीरे निकालें।",
    examples: [
      { hinglish: "Shukriya", devanagari: "शुक्रिया" },
      { hinglish: "Shaam",    devanagari: "शाम" },
      { hinglish: "Shaant",   devanagari: "शांत" },
      { hinglish: "Shaadi",   devanagari: "शादी" },
    ],
  },

  // ── GROUP 3: मूल व्यंजन (Basic Consonants) ────────────────────────────
  {
    id: "ph-k",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "K",
    soundDevanagari: "क",
    soundDescription: "हल्की 'क' की आवाज़",
    tip: "जीभ का पिछला हिस्सा तालू को छुए, हल्की आवाज़।",
    examples: [
      { hinglish: "Kaam",  devanagari: "काम" },
      { hinglish: "Kya",   devanagari: "क्या" },
      { hinglish: "Kal",   devanagari: "कल" },
      { hinglish: "Kuch",  devanagari: "कुछ" },
    ],
  },
  {
    id: "ph-g",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "G",
    soundDevanagari: "ग",
    soundDescription: "हल्की 'ग' की आवाज़",
    tip: "जीभ का पिछला हिस्सा तालू को छुए, आवाज़ नरम।",
    examples: [
      { hinglish: "Gaana",  devanagari: "गाना" },
      { hinglish: "Gaya",   devanagari: "गया" },
      { hinglish: "Gali",   devanagari: "गली" },
      { hinglish: "Garam",  devanagari: "गरम" },
    ],
  },
  {
    id: "ph-j",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "J",
    soundDevanagari: "ज",
    soundDescription: "हल्की 'ज' की आवाज़ — जैसे 'j' in 'jar'",
    tip: "जीभ की नोक तालू को छुए, हल्की आवाज़।",
    examples: [
      { hinglish: "Jao",    devanagari: "जाओ" },
      { hinglish: "Jaldi",  devanagari: "जल्दी" },
      { hinglish: "Jana",   devanagari: "जाना" },
      { hinglish: "Jungle", devanagari: "जंगल" },
    ],
  },
  {
    id: "ph-t",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "T",
    soundDevanagari: "त / ट",
    soundDescription: "'त' या 'ट' की आवाज़ — दोनों को Hinglish में 'T' लिखते हैं",
    tip: "जीभ की नोक दाँतों या तालू को छुए।",
    examples: [
      { hinglish: "Tumhara",  devanagari: "तुम्हारा" },
      { hinglish: "Taiyaar",  devanagari: "तैयार" },
      { hinglish: "Topi",     devanagari: "टोपी" },
      { hinglish: "Thali",    devanagari: "थाली" },
    ],
  },
  {
    id: "ph-d",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "D",
    soundDevanagari: "द / ड",
    soundDescription: "'द' या 'ड' की आवाज़ — दोनों को Hinglish में 'D' लिखते हैं",
    tip: "जीभ की नोक दाँतों या तालू को छुए, आवाज़ नरम।",
    examples: [
      { hinglish: "Dil",     devanagari: "दिल" },
      { hinglish: "Dawa",    devanagari: "दवा" },
      { hinglish: "Danda",   devanagari: "डंडा" },
      { hinglish: "Dost",    devanagari: "दोस्त" },
    ],
  },
  {
    id: "ph-n",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "N",
    soundDevanagari: "न",
    soundDescription: "नाक से निकलने वाली 'न' की आवाज़",
    tip: "जीभ तालू को छुए और आवाज़ नाक से निकले।",
    examples: [
      { hinglish: "Nahi",   devanagari: "नहीं" },
      { hinglish: "Naam",   devanagari: "नाम" },
      { hinglish: "Neend",  devanagari: "नींद" },
      { hinglish: "Naya",   devanagari: "नया" },
    ],
  },
  {
    id: "ph-p",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "P",
    soundDevanagari: "प",
    soundDescription: "हल्की 'प' की आवाज़",
    tip: "दोनों होंठ मिलाएँ और हल्के से खोलें।",
    examples: [
      { hinglish: "Pani",   devanagari: "पानी" },
      { hinglish: "Pyaar",  devanagari: "प्यार" },
      { hinglish: "Paisa",  devanagari: "पैसा" },
      { hinglish: "Pooja",  devanagari: "पूजा" },
    ],
  },
  {
    id: "ph-b",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "B",
    soundDevanagari: "ब",
    soundDescription: "हल्की 'ब' की आवाज़",
    tip: "दोनों होंठ मिलाएँ और आवाज़ के साथ खोलें।",
    examples: [
      { hinglish: "Baat",   devanagari: "बात" },
      { hinglish: "Beta",   devanagari: "बेटा" },
      { hinglish: "Bhai",   devanagari: "भाई" },
      { hinglish: "Baccha", devanagari: "बच्चा" },
    ],
  },
  {
    id: "ph-m",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "M",
    soundDevanagari: "म",
    soundDescription: "नाक से निकलने वाली 'म' की आवाज़",
    tip: "होंठ बंद करें और आवाज़ नाक से गुनगुनाएँ।",
    examples: [
      { hinglish: "Main",   devanagari: "मैं" },
      { hinglish: "Maa",    devanagari: "माँ" },
      { hinglish: "Milna",  devanagari: "मिलना" },
      { hinglish: "Mujhe",  devanagari: "मुझे" },
    ],
  },
  {
    id: "ph-y",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "Y",
    soundDevanagari: "य",
    soundDescription: "'य' की आवाज़ — जैसे 'y' in 'yes'",
    tip: "जीभ का बीच का हिस्सा तालू के पास जाए।",
    examples: [
      { hinglish: "Yaar",   devanagari: "यार" },
      { hinglish: "Yahan",  devanagari: "यहाँ" },
      { hinglish: "Yaad",   devanagari: "याद" },
      { hinglish: "Yeh",    devanagari: "यह" },
    ],
  },
  {
    id: "ph-r",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "R",
    soundDevanagari: "र",
    soundDescription: "हिंदी 'र' — जीभ की नोक हल्के से तालू को छुए",
    tip: "English 'r' जैसी नहीं — जीभ की नोक एक बार तालू को हल्के से छुए।",
    examples: [
      { hinglish: "Raat",   devanagari: "रात" },
      { hinglish: "Rona",   devanagari: "रोना" },
      { hinglish: "Roti",   devanagari: "रोटी" },
      { hinglish: "Rishta", devanagari: "रिश्ता" },
    ],
  },
  {
    id: "ph-l",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "L",
    soundDevanagari: "ल",
    soundDescription: "'ल' की आवाज़ — जैसे 'l' in 'love'",
    tip: "जीभ की नोक ऊपरी दाँतों के पीछे लगे।",
    examples: [
      { hinglish: "Ladka",  devanagari: "लड़का" },
      { hinglish: "Ladki",  devanagari: "लड़की" },
      { hinglish: "Lena",   devanagari: "लेना" },
      { hinglish: "Log",    devanagari: "लोग" },
    ],
  },
  {
    id: "ph-v",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "V / W",
    soundDevanagari: "व",
    soundDescription: "'व' की आवाज़ — 'v' और 'w' के बीच की आवाज़",
    tip: "होंठ थोड़े गोल करें, हल्की हवा के साथ आवाज़।",
    examples: [
      { hinglish: "Waqt",   devanagari: "वक्त" },
      { hinglish: "Varna",  devanagari: "वरना" },
      { hinglish: "Woh",    devanagari: "वो" },
      { hinglish: "Vaapis", devanagari: "वापिस" },
    ],
  },
  {
    id: "ph-s",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "S",
    soundDevanagari: "स",
    soundDescription: "हल्की 'स' — जैसे 's' in 'sun'",
    tip: "दाँत थोड़े पास करें और हवा हल्के से निकालें।",
    examples: [
      { hinglish: "Subah",  devanagari: "सुबह" },
      { hinglish: "Sunna",  devanagari: "सुनना" },
      { hinglish: "Saath",  devanagari: "साथ" },
      { hinglish: "Shukriya", devanagari: "शुक्रिया" },
    ],
  },
  {
    id: "ph-h",
    group: "मूल व्यंजन (Basic Consonants)",
    sound: "H",
    soundDevanagari: "ह",
    soundDescription: "गले से निकलने वाली 'ह' की आवाज़ — जैसे 'h' in 'hello'",
    tip: "गले से हल्की गर्म हवा छोड़ें।",
    examples: [
      { hinglish: "Haan",   devanagari: "हाँ" },
      { hinglish: "Hona",   devanagari: "होना" },
      { hinglish: "Hum",    devanagari: "हम" },
      { hinglish: "Haath",  devanagari: "हाथ" },
    ],
  },
];
