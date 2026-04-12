import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";
import { textToSpeech } from "@workspace/integrations-openai-ai-server/audio";

const router = Router();

interface HinglishItem {
  id: string;
  hinglish: string;
  devanagari: string;
  english: string;
  pronunciation: string;
}

router.get("/hinglish/generate", async (req, res) => {
  const level = (req.query.level as string) ?? "words";
  const count = Math.min(parseInt((req.query.count as string) ?? "10", 10), 20);
  const exclude: string[] = req.query.exclude
    ? (req.query.exclude as string).split(",").filter(Boolean)
    : [];

  let levelPrompt = "";
  let example = "";

  if (level === "words") {
    levelPrompt = "single everyday Hinglish words (like Khana, Pani, Ghar, Beta, Pyaar). Each word should be commonly used in Indian family daily life.";
    example = `{"hinglish":"Subah","devanagari":"सुबह","english":"Morning","pronunciation":"Su-bah"}`;
  } else if (level === "phrases") {
    levelPrompt = "short Hinglish phrases of 2-4 words (like 'Kya hua?', 'Thik hai', 'Aa jao'). Phrases that families use in daily conversation.";
    example = `{"hinglish":"Kuch khao na","devanagari":"कुछ खाओ ना","english":"Please eat something","pronunciation":"Kuch khaa-oh na"}`;
  } else {
    levelPrompt = "full Hinglish sentences of 6-12 words (like 'Main thik hoon, aap kaise ho?'). Complete sentences used in family WhatsApp chats.";
    example = `{"hinglish":"Kal ghar aao, bahut yaad aa rahi hai","devanagari":"कल घर आओ, बहुत याद आ रही है","english":"Come home tomorrow, I am missing you a lot","pronunciation":"Kal ghur aa-oh, ba-hut yaad aa raa-hee hai"}`;
  }

  const excludeNote = exclude.length > 0
    ? `Do NOT include any of these already-learned items: ${exclude.slice(0, 30).join(", ")}.`
    : "";

  const prompt = `You are a Hinglish language teacher helping elderly Indian mothers learn Hinglish (a mix of Hindi and English commonly used in modern India).

Generate exactly ${count} unique ${levelPrompt}

Rules:
- Each item must be genuinely useful in family daily life
- "hinglish" field: written in Roman script (English letters)
- "devanagari" field: the same text written in Devanagari script (Hindi script, e.g. खाना)
- "english" field: clear, simple English translation
- "pronunciation" field: syllable breaks with hyphens, phonetically for non-Hindi speakers
- Each item must be truly different from the others
${excludeNote}

Respond ONLY with a JSON array, no other text:
[
  ${example},
  ...
]`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 2048,
      messages: [{ role: "user", content: prompt }],
    });

    const content = completion.choices[0]?.message?.content ?? "[]";
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    const rawItems: Array<{ hinglish: string; devanagari?: string; english: string; pronunciation: string }> = jsonMatch
      ? JSON.parse(jsonMatch[0])
      : [];

    const items: HinglishItem[] = rawItems.map((item, i) => ({
      id: `ai-${level}-${Date.now()}-${i}`,
      hinglish: item.hinglish,
      devanagari: item.devanagari ?? "",
      english: item.english,
      pronunciation: item.pronunciation,
    }));

    res.json({ items });
  } catch (err) {
    req.log.error({ err }, "Error generating Hinglish content");
    res.status(500).json({ error: "Failed to generate content" });
  }
});

router.post("/hinglish/speak", async (req, res) => {
  const { text } = req.body as { text?: string };

  if (!text || typeof text !== "string") {
    res.status(400).json({ error: "text is required" });
    return;
  }

  try {
    const buffer = await textToSpeech(text, "shimmer", "mp3");
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (err) {
    req.log.error({ err }, "Error generating TTS");
    res.status(500).json({ error: "Failed to generate audio" });
  }
});

export default router;
