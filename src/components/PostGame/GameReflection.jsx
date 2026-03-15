import { useState } from "react";
import { postGameMoods } from "../../data/reflectionOptions";

const colorMap = {
  crushed: { border: "#34D399", bg: "rgba(52,211,153,0.1)", text: "#34D399" },
  "pretty-good": { border: "#60A5FA", bg: "rgba(96,165,250,0.1)", text: "#60A5FA" },
  okay: { border: "#FFB347", bg: "rgba(255,179,71,0.1)", text: "#FFB347" },
  tough: { border: "#F87171", bg: "rgba(248,113,113,0.1)", text: "#F87171" },
  silent: { border: "#A78BFA", bg: "rgba(167,139,250,0.1)", text: "#A78BFA" },
};

export default function GameReflection({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12 animate-fade-in">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">
          Post-Game Debrief
        </p>
        <h2 className="text-2xl font-bold text-white mb-8">How did it go?</h2>

        <div className="space-y-3">
          {postGameMoods.map((mood) => {
            const colors = colorMap[mood.color];
            const isHovered = hovered === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => onSelect(mood)}
                onMouseEnter={() => setHovered(mood.id)}
                onMouseLeave={() => setHovered(null)}
                className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all active:scale-[0.98] text-left"
                style={{
                  borderColor: isHovered ? colors.border : "#1f2937",
                  backgroundColor: isHovered ? colors.bg : "#141414",
                }}
              >
                <span className="text-2xl">{mood.emoji}</span>
                <span
                  className="text-lg font-medium transition-colors"
                  style={{ color: isHovered ? colors.text : "#ffffff" }}
                >
                  {mood.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
