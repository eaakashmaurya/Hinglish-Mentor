import { useState, useCallback } from "react";

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const speak = useCallback((text: string, id: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Your browser does not support text-to-speech. Please try Chrome or Safari.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setSpeaking(true);
      setActiveId(id);
    };
    utterance.onend = () => {
      setSpeaking(false);
      setActiveId(null);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setActiveId(null);
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setActiveId(null);
  }, []);

  return { speak, stop, speaking, activeId };
}
