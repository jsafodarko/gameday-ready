import { useMemo } from "react";
import { getStoryForMood } from "../../data/athleteStories";
import FlowLayout from "../FlowLayout";

export default function AthleteStory({ onBack, currentStep, totalSteps, mood, onContinue }) {
  const story = useMemo(() => getStoryForMood(mood), [mood]);

  return (
    <FlowLayout onBack={onBack} currentStep={currentStep} totalSteps={totalSteps}>
      <p className="text-gray-500 text-sm uppercase tracking-widest mb-8">
        They've Been There
      </p>

      <div className="bg-dark-card border border-gray-200 rounded-3xl p-6 mb-10 text-left shadow-lg shadow-black/20">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={story.image}
            alt={story.name}
            className="w-14 h-14 rounded-full bg-gray-200 object-cover"
          />
          <div>
            <p className="text-gray-900 font-bold text-lg">{story.name}</p>
            <p className="text-gray-500 text-sm">Athlete</p>
          </div>
        </div>

        <p className="text-gray-900 text-lg leading-relaxed mb-6 italic">
          "{story.quote}"
        </p>

        <div className="border-t border-gray-200 pt-4">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
            The Moment
          </p>
          <p className="text-gray-400 text-sm leading-relaxed">
            {story.moment}
          </p>
        </div>
      </div>

      <button
        onClick={onContinue}
        className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-2xl transition-all active:scale-95"
      >
        Continue
      </button>
    </FlowLayout>
  );
}
