import { useState } from "react";
import { HomePage } from "@/pages/HomePage";
import { LearnPage } from "@/pages/LearnPage";
import { PhoneticPage } from "@/pages/PhoneticPage";

type View = "home" | "learn" | "phonetics";

function App() {
  const [view, setView] = useState<View>("home");
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3 | 4>(1);

  const handleSelectLevel = (level: 1 | 2 | 3 | 4) => {
    setSelectedLevel(level);
    if (level === 4) {
      setView("phonetics");
    } else {
      setView("learn");
    }
  };

  const handleBackToHome = () => {
    setView("home");
  };

  if (view === "learn" && selectedLevel !== 4) {
    return <LearnPage levelId={selectedLevel as 1 | 2 | 3} onBack={handleBackToHome} />;
  }

  if (view === "phonetics") {
    return <PhoneticPage onBack={handleBackToHome} />;
  }

  return (
    <HomePage
      onSelectLevel={handleSelectLevel}
      currentLevel={selectedLevel}
    />
  );
}

export default App;
