import { useState } from "react";
import { HomePage } from "@/pages/HomePage";
import { LearnPage } from "@/pages/LearnPage";

type View = "home" | "learn";

function App() {
  const [view, setView] = useState<View>("home");
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);

  const handleSelectLevel = (level: 1 | 2 | 3) => {
    setSelectedLevel(level);
    setView("learn");
  };

  const handleBackToHome = () => {
    setView("home");
  };

  if (view === "learn") {
    return <LearnPage levelId={selectedLevel} onBack={handleBackToHome} />;
  }

  return (
    <HomePage
      onSelectLevel={handleSelectLevel}
      currentLevel={selectedLevel}
    />
  );
}

export default App;
