import { useState, useCallback } from "react";
import HomeScreen from "./components/HomeScreen";
import MoodCheck from "./components/PreGame/MoodCheck";
import IntentionSetting from "./components/PreGame/IntentionSetting";
import BreathingExercise from "./components/PreGame/BreathingExercise";
import ReadyScreen from "./components/PreGame/ReadyScreen";
import LockScreen from "./components/PostGame/LockScreen";
import GameReflection from "./components/PostGame/GameReflection";
import ReflectionQuestions from "./components/PostGame/ReflectionQuestions";
import AthleteStory from "./components/PostGame/AthleteStory";
import JournalResponse from "./components/PostGame/JournalResponse";
import UnlockScreen from "./components/PostGame/UnlockScreen";

const SCREENS = {
  HOME: "home",
  PRE_MOOD: "pre-mood",
  PRE_INTENTION: "pre-intention",
  PRE_BREATHING: "pre-breathing",
  PRE_READY: "pre-ready",
  POST_LOCK: "post-lock",
  POST_MOOD: "post-mood",
  POST_REFLECTION: "post-reflection",
  POST_STORY: "post-story",
  POST_JOURNAL: "post-journal",
  POST_UNLOCK: "post-unlock",
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.HOME);
  const [preGameMood, setPreGameMood] = useState(null);
  const [intentions, setIntentions] = useState(null);
  const [postGameMood, setPostGameMood] = useState(null);

  const reset = useCallback(() => {
    setScreen(SCREENS.HOME);
    setPreGameMood(null);
    setIntentions(null);
    setPostGameMood(null);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.HOME:
        return (
          <HomeScreen
            onStartPreGame={() => setScreen(SCREENS.PRE_MOOD)}
            onStartPostGame={() => setScreen(SCREENS.POST_LOCK)}
          />
        );
      case SCREENS.PRE_MOOD:
        return (
          <MoodCheck
            onSelect={(mood) => {
              setPreGameMood(mood);
              setScreen(SCREENS.PRE_INTENTION);
            }}
          />
        );
      case SCREENS.PRE_INTENTION:
        return (
          <IntentionSetting
            onComplete={(answers) => {
              setIntentions(answers);
              setScreen(SCREENS.PRE_BREATHING);
            }}
          />
        );
      case SCREENS.PRE_BREATHING:
        return (
          <BreathingExercise
            mood={preGameMood}
            onComplete={() => setScreen(SCREENS.PRE_READY)}
          />
        );
      case SCREENS.PRE_READY:
        return <ReadyScreen intentions={intentions} onFinish={reset} />;
      case SCREENS.POST_LOCK:
        return <LockScreen onProceed={() => setScreen(SCREENS.POST_MOOD)} />;
      case SCREENS.POST_MOOD:
        return (
          <GameReflection
            onSelect={(mood) => {
              setPostGameMood(mood);
              setScreen(SCREENS.POST_REFLECTION);
            }}
          />
        );
      case SCREENS.POST_REFLECTION:
        return (
          <ReflectionQuestions
            onComplete={() => setScreen(SCREENS.POST_STORY)}
          />
        );
      case SCREENS.POST_STORY:
        return (
          <AthleteStory
            mood={postGameMood?.label}
            onContinue={() => setScreen(SCREENS.POST_JOURNAL)}
          />
        );
      case SCREENS.POST_JOURNAL:
        return (
          <JournalResponse
            mood={postGameMood?.label}
            onContinue={() => setScreen(SCREENS.POST_UNLOCK)}
          />
        );
      case SCREENS.POST_UNLOCK:
        return <UnlockScreen onFinish={reset} />;
      default:
        return (
          <HomeScreen
            onStartPreGame={() => setScreen(SCREENS.PRE_MOOD)}
            onStartPostGame={() => setScreen(SCREENS.POST_LOCK)}
          />
        );
    }
  };

  return <div className="min-h-dvh bg-dark">{renderScreen()}</div>;
}
