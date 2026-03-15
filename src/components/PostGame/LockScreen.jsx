import { useState, useEffect } from "react";

export default function LockScreen({ onProceed, onClose }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-black via-gray-950 to-gray-900 flex flex-col items-center justify-center px-6 animate-fade-in">
      {/* Simulated lock screen */}
      <div className="text-center mb-12">
        <p className="text-gray-600 text-sm mb-2">
          {new Date().toLocaleDateString([], {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
        <p className="text-6xl font-thin text-white tabular-nums">{time}</p>
      </div>

      <div className="relative bg-dark-card/80 backdrop-blur-lg border border-gray-800 rounded-3xl p-8 max-w-sm w-full text-center">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-400 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>

        <h2 className="text-xl font-bold text-white mb-4">
          Before you scroll
        </h2>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Take 2 minutes to reflect on your game. You owe yourself that.
        </p>

        <button
          onClick={onProceed}
          className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-2xl transition-all active:scale-95"
        >
          Start Debrief
        </button>
      </div>

      <p className="text-gray-700 text-xs mt-8">
        Swipe up to unlock (demo)
      </p>
    </div>
  );
}
