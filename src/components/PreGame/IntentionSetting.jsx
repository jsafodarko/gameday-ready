import { useState } from "react";
import { intentionQuestions } from "../../data/reflectionOptions";
import FlowLayout from "../FlowLayout";

export default function IntentionSetting({ onBack, currentStep, totalSteps, onComplete }) {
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
    <FlowLayout onBack={onBack} currentStep={currentStep} totalSteps={totalSteps}>
      <p className="text-gray-500 text-sm uppercase tracking-widest mb-4">
        Set Your Intention
      </p>
      <div className="flex gap-1.5 mb-8">
        {intentionQuestions.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all ${
              i <= currentQ ? "bg-accent" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-10" key={currentQ}>
        {question.question}
      </h2>

      <div className="space-y-4" key={`opts-${currentQ}`}>
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            className="w-full text-left px-5 py-4 rounded-2xl border border-gray-200 bg-dark-card hover:border-accent hover:bg-accent/5 text-gray-900 text-lg font-medium transition-all active:scale-[0.98]"
          >
            {option}
          </button>
        ))}
      </div>
    </FlowLayout>
  );
}
