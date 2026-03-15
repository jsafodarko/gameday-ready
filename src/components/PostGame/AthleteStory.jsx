import { useMemo } from "react";
import { getStoryForMood } from "../../data/athleteStories";

export default function AthleteStory({ mood, onContinue }) {
  const story = useMemo(() => getStoryForMood(mood), [mood]);

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12 animate-fade-in">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <p className="text-gray-500 text-sm uppercase tracking-widest mb-6">
          They've Been There
        </p>

        <div className="bg-dark-card border border-gray-800 rounded-3xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-5">
            <img
              src={story.image}
              alt={story.name}
              className="w-14 h-14 rounded-full bg-gray-800"
            />
            <div>
              <p className="text-white font-bold text-lg">{story.name}</p>
              <p className="text-gray-500 text-sm">Athlete</p>
            </div>
          </div>

          <p className="text-white text-lg leading-relaxed mb-5 italic">
            "{story.quote}"
          </p>

          <div className="border-t border-gray-800 pt-4">
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">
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
      </div>
    </div>
  );
}
