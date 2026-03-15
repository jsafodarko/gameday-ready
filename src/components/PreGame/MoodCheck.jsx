import { useState } from "react";
import { preGameMoods } from "../../data/reflectionOptions";
import FlowLayout from "../FlowLayout";

const colorMap = {
  nervous: { border: "#FFB347", bg: "rgba(255,179,71,0.1)", text: "#FFB347" },
  overthinking: { border: "#A78BFA", bg: "rgba(167,139,250,0.1)", text: "#A78BFA" },
  confident: { border: "#34D399", bg: "rgba(52,211,153,0.1)", text: "#34D399" },
  tired: { border: "#60A5FA", bg: "rgba(96,165,250,0.1)", text: "#60A5FA" },
  angry: { border: "#F87171", bg: "rgba(248,113,113,0.1)", text: "#F87171" },
};

export default function MoodCheck({ onBack, currentStep, totalSteps, onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <FlowLayout onBack={onBack} currentStep={currentStep} totalSteps={totalSteps}>
      <p className="text-gray-500 text-sm uppercase tracking-widest mb-4">
        Pre-Game Check-In
      </p>
      <h2 className="text-2xl font-bold text-gray-900 mb-10">
        How are you feeling right now?
      </h2>

      <div className="space-y-4">
        {preGameMoods.map((mood) => {
          const colors = colorMap[mood.color];
          const isHovered = hovered === mood.id;
          return (
            <button
              key={mood.id}
              onClick={() => onSelect(mood)}
              onMouseEnter={() => setHovered(mood.id)}
              onMouseLeave={() => setHovered(null)}
              className="w-full flex items-center gap-4 px-5 py-5 rounded-2xl border transition-all active:scale-[0.98] text-left"
              style={{
                borderColor: isHovered ? colors.border : "#e2e8f0",
                backgroundColor: isHovered ? colors.bg : "#ffffff",
              }}
            >
              <span className="text-3xl">{mood.emoji}</span>
              <span
                className="text-lg font-medium transition-colors"
                style={{ color: isHovered ? colors.text : "#1a2332" }}
              >
                {mood.label}
              </span>
            </button>
          );
        })}
      </div>
    </FlowLayout>
  );
}
