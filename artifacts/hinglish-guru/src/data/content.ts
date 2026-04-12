export interface LearningItem {
  id: string;
  hinglish: string;
  english: string;
  pronunciation?: string;
}

export interface Level {
  id: 1 | 2 | 3;
  name: string;
  description: string;
  items: LearningItem[];
}

export const levels: Level[] = [
  {
    id: 1,
    name: "Shabd (Words)",
    description: "Basic everyday words",
    items: [
      { id: "w1", hinglish: "Khana", english: "Food / Meal", pronunciation: "Khaa-naa" },
      { id: "w2", hinglish: "Pani", english: "Water", pronunciation: "Paa-nee" },
      { id: "w3", hinglish: "Ghar", english: "Home", pronunciation: "Ghur" },
      { id: "w4", hinglish: "Beta", english: "Son / Child (affectionate)", pronunciation: "Bay-taa" },
      { id: "w5", hinglish: "Beti", english: "Daughter", pronunciation: "Bay-tee" },
      { id: "w6", hinglish: "Acha", english: "Okay / Good", pronunciation: "Ach-chaa" },
      { id: "w7", hinglish: "Nahi", english: "No", pronunciation: "Na-heen" },
      { id: "w8", hinglish: "Haan", english: "Yes", pronunciation: "Haan" },
      { id: "w9", hinglish: "Chai", english: "Tea", pronunciation: "Chaa-ee" },
      { id: "w10", hinglish: "Dawa", english: "Medicine", pronunciation: "Daa-waa" },
      { id: "w11", hinglish: "Neend", english: "Sleep", pronunciation: "Neend" },
      { id: "w12", hinglish: "Kal", english: "Tomorrow / Yesterday", pronunciation: "Kul" },
      { id: "w13", hinglish: "Abhi", english: "Right now", pronunciation: "Ab-hee" },
      { id: "w14", hinglish: "Pyaar", english: "Love", pronunciation: "Pyaar" },
      { id: "w15", hinglish: "Paisa", english: "Money", pronunciation: "Pai-saa" },
      { id: "w16", hinglish: "Kaam", english: "Work", pronunciation: "Kaam" },
      { id: "w17", hinglish: "Aaram", english: "Rest", pronunciation: "Aa-raam" },
      { id: "w18", hinglish: "Baccha", english: "Child / Baby", pronunciation: "Buch-chaa" },
      { id: "w19", hinglish: "Dost", english: "Friend", pronunciation: "Dost" },
      { id: "w20", hinglish: "Raat", english: "Night", pronunciation: "Raat" },
    ],
  },
  {
    id: 2,
    name: "Vakya-Ang (Phrases)",
    description: "Short common phrases",
    items: [
      { id: "p1", hinglish: "Kya hua?", english: "What happened?", pronunciation: "Kyaa hu-aa?" },
      { id: "p2", hinglish: "Thik hai", english: "It's okay / Alright", pronunciation: "Theek hai" },
      { id: "p3", hinglish: "Kahan ho?", english: "Where are you?", pronunciation: "Ka-haan ho?" },
      { id: "p4", hinglish: "Aa jao", english: "Please come", pronunciation: "Aa jaa-oh" },
      { id: "p5", hinglish: "Khana khao", english: "Eat your food", pronunciation: "Khaa-naa khaa-oh" },
      { id: "p6", hinglish: "Neend aa rahi hai", english: "I am feeling sleepy", pronunciation: "Neend aa raa-hee hai" },
      { id: "p7", hinglish: "Kal milte hain", english: "We will meet tomorrow", pronunciation: "Kul mil-tay hain" },
      { id: "p8", hinglish: "Bohot badhiya!", english: "Very good! / Excellent!", pronunciation: "Boh-hot bud-hee-yaa" },
      { id: "p9", hinglish: "Suno zara", english: "Listen for a moment", pronunciation: "Su-noh za-raa" },
      { id: "p10", hinglish: "Koi baat nahi", english: "No problem / Never mind", pronunciation: "Ko-ee baat na-heen" },
    ],
  },
  {
    id: 3,
    name: "Poora Vakya (Sentences)",
    description: "Full chat sentences",
    items: [
      { id: "s1", hinglish: "Main thik hoon, aap kaise ho?", english: "I am fine, how are you?", pronunciation: "Main theek hoon, aap kai-say ho?" },
      { id: "s2", hinglish: "Khana kha liya?", english: "Have you eaten?", pronunciation: "Khaa-naa khaa lee-yaa?" },
      { id: "s3", hinglish: "Aaj kya plan hai?", english: "What is the plan for today?", pronunciation: "Aaj kyaa plan hai?" },
      { id: "s4", hinglish: "Mujhe tumse baat karni thi", english: "I wanted to talk to you", pronunciation: "Mu-jhay tum-say baat kar-nee thee" },
      { id: "s5", hinglish: "Kab ghar aa rahe ho?", english: "When are you coming home?", pronunciation: "Kub ghur aa raa-hay ho?" },
      { id: "s6", hinglish: "Bahut time ho gaya, kahan the?", english: "It has been a long time, where were you?", pronunciation: "Ba-hut time ho ga-yaa, ka-haan thay?" },
      { id: "s7", hinglish: "Aaj dinner mein kya banaaon?", english: "What should I make for dinner today?", pronunciation: "Aaj dinner mein kyaa ba-naa-on?" },
      { id: "s8", hinglish: "Video call karo na, bahut yaad aa rahi hai", english: "Please video call, I am missing you a lot", pronunciation: "Video call ka-ro na, ba-hut yaad aa raa-hee hai" },
      { id: "s9", hinglish: "Dawai khana mat bhoolo", english: "Don't forget to take your medicine", pronunciation: "Daa-waa-ee khaa-naa mat boo-lo" },
      { id: "s10", hinglish: "Raat ko thoda aaram karo, subah baat karte hain", english: "Rest tonight, we will talk in the morning", pronunciation: "Raat ko tho-daa aa-raam ka-ro, su-bah baat kar-tay hain" },
    ],
  },
];
