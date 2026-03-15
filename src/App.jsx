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

const PRE_GAME_FLOW = [SCREENS.PRE_MOOD, SCREENS.PRE_INTENTION, SCREENS.PRE_BREATHING, SCREENS.PRE_READY];
const POST_GAME_FLOW = [SCREENS.POST_MOOD, SCREENS.POST_REFLECTION, SCREENS.POST_STORY, SCREENS.POST_JOURNAL, SCREENS.POST_UNLOCK];

function getFlowInfo(screen) {
  let idx = PRE_GAME_FLOW.indexOf(screen);
  if (idx !== -1) return { flow: PRE_GAME_FLOW, index: idx };
  idx = POST_GAME_FLOW.indexOf(screen);
  if (idx !== -1) return { flow: POST_GAME_FLOW, index: idx };
  return null;
}

function getPreviousScreen(screen) {
  const info = getFlowInfo(screen);
  if (!info) return SCREENS.HOME;
  if (info.index === 0) return SCREENS.HOME;
  return info.flow[info.index - 1];
}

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

  const goBack = useCallback(() => {
    setScreen(getPreviousScreen(screen));
  }, [screen]);

  const flowInfo = getFlowInfo(screen);
  const currentStep = flowInfo ? flowInfo.index : 0;
  const totalSteps = flowInfo ? flowInfo.flow.length : 0;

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
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onSelect={(mood) => {
              setPreGameMood(mood);
              setScreen(SCREENS.PRE_INTENTION);
            }}
          />
        );
      case SCREENS.PRE_INTENTION:
        return (
          <IntentionSetting
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onComplete={(answers) => {
              setIntentions(answers);
              setScreen(SCREENS.PRE_BREATHING);
            }}
          />
        );
      case SCREENS.PRE_BREATHING:
        return (
          <BreathingExercise
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            mood={preGameMood}
            onComplete={() => setScreen(SCREENS.PRE_READY)}
          />
        );
      case SCREENS.PRE_READY:
        return (
          <ReadyScreen
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            intentions={intentions}
            onFinish={reset}
          />
        );
      case SCREENS.POST_LOCK:
        return <LockScreen onProceed={() => setScreen(SCREENS.POST_MOOD)} onClose={reset} />;
      case SCREENS.POST_MOOD:
        return (
          <GameReflection
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onSelect={(mood) => {
              setPostGameMood(mood);
              setScreen(SCREENS.POST_REFLECTION);
            }}
          />
        );
      case SCREENS.POST_REFLECTION:
        return (
          <ReflectionQuestions
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onComplete={() => setScreen(SCREENS.POST_STORY)}
          />
        );
      case SCREENS.POST_STORY:
        return (
          <AthleteStory
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            mood={postGameMood?.label}
            onContinue={() => setScreen(SCREENS.POST_JOURNAL)}
          />
        );
      case SCREENS.POST_JOURNAL:
        return (
          <JournalResponse
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            mood={postGameMood?.label}
            onContinue={() => setScreen(SCREENS.POST_UNLOCK)}
          />
        );
      case SCREENS.POST_UNLOCK:
        return (
          <UnlockScreen
            onBack={goBack}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onFinish={reset}
          />
        );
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
