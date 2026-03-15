import { useState, useEffect, useRef, useCallback } from "react";
import { breathingPattern, durationOptions, moodBreathingMessages } from "../../data/breathingPatterns";

const PHASES = [
  { key: "inhale", label: "Breathe in", duration: breathingPattern.inhale },
  { key: "holdIn", label: "Hold", duration: breathingPattern.holdIn },
  { key: "exhale", label: "Breathe out", duration: breathingPattern.exhale },
  { key: "holdOut", label: "Hold", duration: breathingPattern.holdOut },
];

const CYCLE_DURATION = PHASES.reduce((sum, p) => sum + p.duration, 0);

export default function BreathingExercise({ mood, onComplete }) {
  const [duration, setDuration] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [phase, setPhase] = useState(0);
  const [phaseTime, setPhaseTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  const messages = moodBreathingMessages[mood?.id] || moodBreathingMessages.nervous;

  const handleAudioToggle = useCallback(() => {
    if (!audioRef.current || !audioLoaded) return;
    if (audioPlaying) {
      audioRef.current.pause();
      setAudioPlaying(false);
    } else {
      audioRef.current.play().then(() => setAudioPlaying(true)).catch(() => {});
    }
  }, [audioLoaded, audioPlaying]);

  const startExercise = (secs) => {
    setDuration(secs);
    setTimeLeft(secs);
    setPhase(0);
    setPhaseTime(0);
    setIsRunning(true);
  };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          if (audioRef.current) audioRef.current.pause();
          onComplete();
          return 0;
        }
        return t - 1;
      });

      setPhaseTime((pt) => {
        const currentPhase = PHASES[phase];
        if (pt + 1 >= currentPhase.duration) {
          setPhase((p) => (p + 1) % PHASES.length);
          return 0;
        }
        return pt + 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, phase, onComplete]);

  const currentPhase = PHASES[phase];
  const progress = duration ? ((duration - timeLeft) / duration) * 100 : 0;

  const circleScale =
    currentPhase.key === "inhale"
      ? 0.6 + (0.4 * phaseTime) / currentPhase.duration
      : currentPhase.key === "exhale"
      ? 1 - (0.4 * phaseTime) / currentPhase.duration
      : currentPhase.key === "holdIn"
      ? 1
      : 0.6;

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  if (!duration) {
    return (
      <div className="flex flex-col min-h-dvh px-6 py-12 animate-fade-in">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full text-center">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">
            Mental Warm-Up
          </p>
          <h2 className="text-2xl font-bold text-white mb-3">
            {messages.intro}
          </h2>
          <p className="text-gray-400 mb-10">{messages.cue}</p>

          <p className="text-gray-500 text-sm mb-4">How long?</p>
          <div className="flex gap-3 justify-center">
            {durationOptions.map((opt) => (
              <button
                key={opt.seconds}
                onClick={() => startExercise(opt.seconds)}
                className="flex-1 max-w-[120px] py-4 rounded-2xl border border-gray-800 bg-dark-card hover:border-accent hover:bg-accent/5 text-white font-semibold transition-all active:scale-95"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12 animate-fade-in">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        {/* Breathing circle */}
        <div className="relative w-64 h-64 flex items-center justify-center mb-10">
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-full border-2 border-accent/20 transition-transform duration-1000 ease-in-out"
            style={{ transform: `scale(${circleScale})` }}
          />
          {/* Main circle */}
          <div
            className="w-48 h-48 rounded-full bg-accent/10 border border-accent/40 flex items-center justify-center transition-transform duration-1000 ease-in-out"
            style={{
              transform: `scale(${circleScale})`,
              boxShadow: `0 0 ${30 + circleScale * 30}px rgba(255, 107, 43, ${0.1 + circleScale * 0.2})`,
            }}
          >
            <div className="text-center">
              <p className="text-accent text-xl font-bold mb-1">
                {currentPhase.label}
              </p>
              <p className="text-gray-500 text-sm">
                {currentPhase.duration - phaseTime}s
              </p>
            </div>
          </div>
        </div>

        {/* Timer */}
        <p className="text-3xl font-bold text-white mb-2 tabular-nums">
          {formatTime(timeLeft)}
        </p>

        {/* Progress bar */}
        <div className="w-full max-w-xs h-1 bg-gray-800 rounded-full overflow-hidden mb-8">
          <div
            className="h-full bg-accent rounded-full transition-all duration-1000 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Audio player */}
        <div className="flex items-center gap-3">
          <audio
            ref={audioRef}
            src="/src/assets/audio/track.mp3"
            loop
            onCanPlay={() => setAudioLoaded(true)}
            onError={() => setAudioLoaded(false)}
          />
          <button
            onClick={handleAudioToggle}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all ${
              audioLoaded
                ? "border-gray-700 text-gray-400 hover:text-white hover:border-gray-600"
                : "border-gray-800 text-gray-700 cursor-not-allowed"
            }`}
            disabled={!audioLoaded}
          >
            {audioPlaying ? (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
                Pause
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                {audioLoaded ? "Play Music" : "No audio loaded"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
