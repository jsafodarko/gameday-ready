import { useState, useEffect } from "react";

export default function HomeScreen({ onStartPreGame, onStartPostGame }) {
  const [name, setName] = useState("");
  const [showNameEntry, setShowNameEntry] = useState(true);
  const [savedName, setSavedName] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("athlete-name");
    if (stored) {
      setSavedName(stored);
      setShowNameEntry(false);
    }
  }, []);

  const handleSaveName = () => {
    if (name.trim()) {
      localStorage.setItem("athlete-name", name.trim());
      setSavedName(name.trim());
      setShowNameEntry(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-6 animate-fade-in">
      {/* Logo / Brand */}
      <div className="mb-12 text-center">
        <div className="w-20 h-20 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🏀</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">
          LockedIN
        </h1>
        <p className="text-gray-500 text-sm uppercase tracking-widest">
          Wake & Chase Sports
        </p>
      </div>

      {showNameEntry ? (
        <div className="w-full max-w-xs animate-slide-up">
          <p className="text-gray-600 text-center mb-6 text-lg">
            What's your name, athlete?
          </p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
            placeholder="Your name"
            className="w-full bg-dark-card border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-center text-lg focus:outline-none focus:border-accent transition-colors"
            autoFocus
          />
          <button
            onClick={handleSaveName}
            disabled={!name.trim()}
            className="w-full mt-6 bg-accent hover:bg-accent/90 disabled:opacity-30 disabled:hover:bg-accent text-white font-semibold py-3 rounded-xl transition-all active:scale-95"
          >
            Let's Go
          </button>
        </div>
      ) : (
        <div className="w-full max-w-xs animate-slide-up">
          <p className="text-gray-600 text-center mb-10 text-lg">
            What's up, <span className="text-gray-900 font-semibold">{savedName}</span>
          </p>

          <div className="space-y-4">
            <button
              onClick={onStartPreGame}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-lg py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-accent/20"
            >
              Pre-Game
            </button>
            <button
              onClick={onStartPostGame}
              className="w-full bg-dark-card hover:bg-dark-hover border border-gray-200 text-gray-900 font-bold text-lg py-4 rounded-2xl transition-all active:scale-95"
            >
              Post-Game
            </button>
          </div>

          <div className="mt-12 pt-6 border-t border-gray-200/50 text-center">
            <button
              onClick={() => {
                setShowNameEntry(true);
                setSavedName("");
                setName("");
              }}
              className="text-gray-500 text-sm hover:text-gray-700 transition-colors"
            >
              Change name
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
