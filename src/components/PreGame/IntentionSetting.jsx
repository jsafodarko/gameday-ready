import { useState } from "react";
import { intentionQuestions } from "../../data/reflectionOptions";

export default function IntentionSetting({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);

  const question = intentionQuestions[currentQ];
  const isLast = currentQ === intentionQuestions.length - 1;

  const handleSelect = (option) => {
    const newAnswers = { ...answers, [currentQ]: option };
    setAnswers(newAnswers);

    if (isLast) {
      onComplete(newAnswers);
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12 animate-fade-in">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <p className="text-gray-500 text-sm uppercase tracking-widest mb-1">
          Set Your Intention
        </p>
        <div className="flex gap-1.5 mb-6">
          {intentionQuestions.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i <= currentQ ? "bg-accent" : "bg-gray-800"
              }`}
            />
          ))}
        </div>

        <h2 className="text-xl font-bold text-white mb-8" key={currentQ}>
          {question.question}
        </h2>

        <div className="space-y-3" key={`opts-${currentQ}`}>
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className="w-full text-left px-5 py-4 rounded-2xl border border-gray-800 bg-dark-card hover:border-accent hover:bg-accent/5 text-white text-lg transition-all active:scale-[0.98]"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
