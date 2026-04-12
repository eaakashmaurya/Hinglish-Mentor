export interface LearningItem {
  id: string;
  hinglish: string;
  devanagari: string;
  english: string;
  pronunciation?: string;
}

export interface Level {
  id: 1 | 2 | 3;
  name: string;
  description: string;
  items: LearningItem[];
}

export interface PhoneticExample {
  hinglish: string;
  devanagari: string;
  english: string;
}

export interface PhoneticEntry {
  id: string;
  sound: string;
  soundDevanagari: string;
  soundDescription: string;
  tip: string;
  examples: PhoneticExample[];
}

export const levels: Level[] = [
  {
    id: 1,
    name: "Shabd (Words)",
    description: "Basic everyday words",
    items: [
      { id: "w1", hinglish: "Khana", devanagari: "खाना", english: "Food / Meal", pronunciation: "Khaa-naa" },
      { id: "w2", hinglish: "Pani", devanagari: "पानी", english: "Water", pronunciation: "Paa-nee" },
      { id: "w3", hinglish: "Ghar", devanagari: "घर", english: "Home", pronunciation: "Ghur" },
      { id: "w4", hinglish: "Beta", devanagari: "बेटा", english: "Son / Child (affectionate)", pronunciation: "Bay-taa" },
      { id: "w5", hinglish: "Beti", devanagari: "बेटी", english: "Daughter", pronunciation: "Bay-tee" },
      { id: "w6", hinglish: "Acha", devanagari: "अच्छा", english: "Okay / Good", pronunciation: "Ach-chaa" },
      { id: "w7", hinglish: "Nahi", devanagari: "नहीं", english: "No", pronunciation: "Na-heen" },
      { id: "w8", hinglish: "Haan", devanagari: "हाँ", english: "Yes", pronunciation: "Haan" },
      { id: "w9", hinglish: "Chai", devanagari: "चाय", english: "Tea", pronunciation: "Chaa-ee" },
      { id: "w10", hinglish: "Dawa", devanagari: "दवा", english: "Medicine", pronunciation: "Daa-waa" },
      { id: "w11", hinglish: "Neend", devanagari: "नींद", english: "Sleep", pronunciation: "Neend" },
      { id: "w12", hinglish: "Kal", devanagari: "कल", english: "Tomorrow / Yesterday", pronunciation: "Kul" },
      { id: "w13", hinglish: "Abhi", devanagari: "अभी", english: "Right now", pronunciation: "Ab-hee" },
      { id: "w14", hinglish: "Pyaar", devanagari: "प्यार", english: "Love", pronunciation: "Pyaar" },
      { id: "w15", hinglish: "Paisa", devanagari: "पैसा", english: "Money", pronunciation: "Pai-saa" },
      { id: "w16", hinglish: "Kaam", devanagari: "काम", english: "Work", pronunciation: "Kaam" },
      { id: "w17", hinglish: "Aaram", devanagari: "आराम", english: "Rest", pronunciation: "Aa-raam" },
      { id: "w18", hinglish: "Baccha", devanagari: "बच्चा", english: "Child / Baby", pronunciation: "Buch-chaa" },
      { id: "w19", hinglish: "Dost", devanagari: "दोस्त", english: "Friend", pronunciation: "Dost" },
      { id: "w20", hinglish: "Raat", devanagari: "रात", english: "Night", pronunciation: "Raat" },
    ],
  },
  {
    id: 2,
    name: "Vakya-Ang (Phrases)",
    description: "Short common phrases",
    items: [
      { id: "p1", hinglish: "Kya hua?", devanagari: "क्या हुआ?", english: "What happened?" },
      { id: "p2", hinglish: "Thik hai", devanagari: "ठीक है", english: "It's okay / Alright" },
      { id: "p3", hinglish: "Kahan ho?", devanagari: "कहाँ हो?", english: "Where are you?" },
      { id: "p4", hinglish: "Aa jao", devanagari: "आ जाओ", english: "Please come" },
      { id: "p5", hinglish: "Khana khao", devanagari: "खाना खाओ", english: "Eat your food" },
      { id: "p6", hinglish: "Neend aa rahi hai", devanagari: "नींद आ रही है", english: "I am feeling sleepy" },
      { id: "p7", hinglish: "Kal milte hain", devanagari: "कल मिलते हैं", english: "We will meet tomorrow" },
      { id: "p8", hinglish: "Bohot badhiya!", devanagari: "बहुत बढ़िया!", english: "Very good! / Excellent!" },
      { id: "p9", hinglish: "Suno zara", devanagari: "सुनो ज़रा", english: "Listen for a moment" },
      { id: "p10", hinglish: "Koi baat nahi", devanagari: "कोई बात नहीं", english: "No problem / Never mind" },
    ],
  },
  {
    id: 3,
    name: "Poora Vakya (Sentences)",
    description: "Full chat sentences",
    items: [
      { id: "s1", hinglish: "Main thik hoon, aap kaise ho?", devanagari: "मैं ठीक हूँ, आप कैसे हो?", english: "I am fine, how are you?" },
      { id: "s2", hinglish: "Khana kha liya?", devanagari: "खाना खा लिया?", english: "Have you eaten?" },
      { id: "s3", hinglish: "Aaj kya plan hai?", devanagari: "आज क्या प्लान है?", english: "What is the plan for today?" },
      { id: "s4", hinglish: "Mujhe tumse baat karni thi", devanagari: "मुझे तुमसे बात करनी थी", english: "I wanted to talk to you" },
      { id: "s5", hinglish: "Kab ghar aa rahe ho?", devanagari: "कब घर आ रहे हो?", english: "When are you coming home?" },
      { id: "s6", hinglish: "Bahut time ho gaya, kahan the?", devanagari: "बहुत टाइम हो गया, कहाँ थे?", english: "It has been a long time, where were you?" },
      { id: "s7", hinglish: "Aaj dinner mein kya banaaon?", devanagari: "आज डिनर में क्या बनाऊँ?", english: "What should I make for dinner today?" },
      { id: "s8", hinglish: "Video call karo na, bahut yaad aa rahi hai", devanagari: "वीडियो कॉल करो ना, बहुत याद आ रही है", english: "Please video call, I am missing you a lot" },
      { id: "s9", hinglish: "Dawai khana mat bhoolo", devanagari: "दवाई खाना मत भूलो", english: "Don't forget to take your medicine" },
      { id: "s10", hinglish: "Raat ko thoda aaram karo, subah baat karte hain", devanagari: "रात को थोड़ा आराम करो, सुबह बात करते हैं", english: "Rest tonight, we will talk in the morning" },
    ],
  },
];

export const phoneticEntries: PhoneticEntry[] = [
  {
    id: "ph1",
    sound: "KH",
    soundDevanagari: "ख",
    soundDescription: "A breathy 'k' — like clearing your throat gently",
    tip: "Put your hand near your mouth. You should feel a puff of air.",
    examples: [
      { hinglish: "Khana", devanagari: "खाना", english: "Food" },
      { hinglish: "Khush", devanagari: "खुश", english: "Happy" },
      { hinglish: "Khabar", devanagari: "ख़बर", english: "News" },
      { hinglish: "Khaali", devanagari: "खाली", english: "Empty" },
    ],
  },
  {
    id: "ph2",
    sound: "GH",
    soundDevanagari: "घ",
    soundDescription: "A deep 'g' — heavier than the English 'g'",
    tip: "Say 'g' but make it come from deeper in your throat.",
    examples: [
      { hinglish: "Ghar", devanagari: "घर", english: "Home" },
      { hinglish: "Ghee", devanagari: "घी", english: "Clarified butter" },
      { hinglish: "Ghabrao mat", devanagari: "घबराओ मत", english: "Don't worry" },
      { hinglish: "Ghanta", devanagari: "घंटा", english: "Hour / Bell" },
    ],
  },
  {
    id: "ph3",
    sound: "CH",
    soundDevanagari: "च",
    soundDescription: "Like 'ch' in 'chair' — soft and clear",
    tip: "Touch your tongue to the roof of your mouth then release.",
    examples: [
      { hinglish: "Chai", devanagari: "चाय", english: "Tea" },
      { hinglish: "Chalo", devanagari: "चलो", english: "Let's go" },
      { hinglish: "Chota", devanagari: "छोटा", english: "Small" },
      { hinglish: "Baccha", devanagari: "बच्चा", english: "Child" },
    ],
  },
  {
    id: "ph4",
    sound: "TH",
    soundDevanagari: "ठ",
    soundDescription: "NOT like English 'th' — it's a firm 'T' sound",
    tip: "This is NOT the 'th' in 'the'. Say a strong 'T' — no tongue between teeth.",
    examples: [
      { hinglish: "Thik", devanagari: "ठीक", english: "Okay / Fine" },
      { hinglish: "Thanda", devanagari: "ठंडा", english: "Cold" },
      { hinglish: "Thodi", devanagari: "थोड़ी", english: "A little" },
      { hinglish: "Thak gaya", devanagari: "थक गया", english: "Got tired" },
    ],
  },
  {
    id: "ph5",
    sound: "BH",
    soundDevanagari: "भ",
    soundDescription: "A 'b' with breath — like 'b' followed by 'h'",
    tip: "Say 'b' and let out a puff of air right after.",
    examples: [
      { hinglish: "Bhai", devanagari: "भाई", english: "Brother" },
      { hinglish: "Bhook", devanagari: "भूख", english: "Hunger" },
      { hinglish: "Bahut", devanagari: "बहुत", english: "Very / A lot" },
      { hinglish: "Bheja", devanagari: "भेजा", english: "Sent / Brain" },
    ],
  },
  {
    id: "ph6",
    sound: "PH",
    soundDevanagari: "फ",
    soundDescription: "Like 'f' in English — a light blowing sound",
    tip: "Let your upper teeth touch your lower lip and blow air gently.",
    examples: [
      { hinglish: "Phool", devanagari: "फूल", english: "Flower" },
      { hinglish: "Phir", devanagari: "फिर", english: "Then / Again" },
      { hinglish: "Phark", devanagari: "फर्क", english: "Difference" },
      { hinglish: "Phir milenge", devanagari: "फिर मिलेंगे", english: "We will meet again" },
    ],
  },
  {
    id: "ph7",
    sound: "SH",
    soundDevanagari: "श",
    soundDescription: "Like 'sh' in 'shoe' — a soft hissing sound",
    tip: "Round your lips slightly and push air through your teeth.",
    examples: [
      { hinglish: "Shukriya", devanagari: "शुक्रिया", english: "Thank you" },
      { hinglish: "Shaam", devanagari: "शाम", english: "Evening" },
      { hinglish: "Shaant", devanagari: "शांत", english: "Calm / Quiet" },
      { hinglish: "Shaadi", devanagari: "शादी", english: "Wedding / Marriage" },
    ],
  },
  {
    id: "ph8",
    sound: "DH",
    soundDevanagari: "ध",
    soundDescription: "A 'd' with breath — heavier than English 'd'",
    tip: "Say 'd' and release a soft puff of air right after.",
    examples: [
      { hinglish: "Dhoop", devanagari: "धूप", english: "Sunlight" },
      { hinglish: "Dhyan", devanagari: "ध्यान", english: "Attention / Mind" },
      { hinglish: "Dhaniya", devanagari: "धनिया", english: "Coriander" },
      { hinglish: "Dheere", devanagari: "धीरे", english: "Slowly" },
    ],
  },
  {
    id: "ph9",
    sound: "AA",
    soundDevanagari: "आ",
    soundDescription: "A long, open 'a' — like saying 'aah' at the doctor",
    tip: "Open your mouth wide and hold the sound a little longer.",
    examples: [
      { hinglish: "Aaj", devanagari: "आज", english: "Today" },
      { hinglish: "Aap", devanagari: "आप", english: "You (respectful)" },
      { hinglish: "Aaram", devanagari: "आराम", english: "Rest" },
      { hinglish: "Aa jao", devanagari: "आ जाओ", english: "Please come" },
    ],
  },
  {
    id: "ph10",
    sound: "AI / EI",
    soundDevanagari: "ऐ",
    soundDescription: "Like 'ay' in 'day' — a bright, forward sound",
    tip: "Smile slightly while saying this sound — it helps get it right.",
    examples: [
      { hinglish: "Paisa", devanagari: "पैसा", english: "Money" },
      { hinglish: "Aisa", devanagari: "ऐसा", english: "Like this" },
      { hinglish: "Baithna", devanagari: "बैठना", english: "To sit" },
      { hinglish: "Kaise", devanagari: "कैसे", english: "How" },
    ],
  },
  {
    id: "ph11",
    sound: "OO / U",
    soundDevanagari: "ऊ",
    soundDescription: "A long 'oo' — like 'food' or 'moon'",
    tip: "Round your lips into an 'O' shape and hold the sound.",
    examples: [
      { hinglish: "Phool", devanagari: "फूल", english: "Flower" },
      { hinglish: "Doori", devanagari: "दूरी", english: "Distance" },
      { hinglish: "Pooja", devanagari: "पूजा", english: "Prayer / Worship" },
      { hinglish: "Bhook", devanagari: "भूख", english: "Hunger" },
    ],
  },
  {
    id: "ph12",
    sound: "NG",
    soundDevanagari: "ं (Anusvara)",
    soundDescription: "A nasal hum — like the 'ng' in 'song'",
    tip: "Let the sound come through your nose. You'll feel your nose vibrate.",
    examples: [
      { hinglish: "Haan", devanagari: "हाँ", english: "Yes" },
      { hinglish: "Neend", devanagari: "नींद", english: "Sleep" },
      { hinglish: "Main", devanagari: "मैं", english: "I / Me" },
      { hinglish: "Sunna", devanagari: "सुनना", english: "To listen" },
    ],
  },
];
