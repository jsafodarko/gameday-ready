import { useState } from "react";
import { getResponseForMood } from "../../data/mentorResponses";

export default function JournalResponse({ mood, onContinue }) {
  const [entry, setEntry] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [response, setResponse] = useState("");

  const handleSubmit = () => {
    setResponse(getResponseForMood(mood));
    setSubmitted(true);
  };

  const handleSkip = () => {
    setResponse(getResponseForMood(mood));
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12 animate-fade-in">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        {!submitted ? (
          <>
            <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">
              Your Words
            </p>
            <h2 className="text-xl font-bold text-white mb-2">
              Anything on your mind?
            </h2>
            <p className="text-gray-500 mb-6">Say it here. No one else sees this.</p>

            <textarea
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              placeholder="Whatever's on your mind..."
              rows={5}
              className="w-full bg-dark-card border border-gray-800 rounded-2xl px-5 py-4 text-white text-lg resize-none focus:outline-none focus:border-accent/50 transition-colors mb-6 placeholder:text-gray-700"
            />

            <div className="flex gap-3">
              <button
                onClick={handleSkip}
                className="flex-1 border border-gray-800 text-gray-400 font-semibold py-4 rounded-2xl transition-all active:scale-95 hover:bg-dark-hover"
              >
                Skip
              </button>
              <button
                onClick={handleSubmit}
                disabled={!entry.trim()}
                className="flex-1 bg-accent hover:bg-accent/90 disabled:opacity-30 text-white font-semibold py-4 rounded-2xl transition-all active:scale-95"
              >
                Submit
              </button>
            </div>
          </>
        ) : (
          <div className="animate-slide-up">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">💬</span>
            </div>

            <div className="bg-dark-card border border-gray-800 rounded-2xl px-6 py-5 mb-8">
              <p className="text-white text-lg leading-relaxed">{response}</p>
            </div>

            <button
              onClick={onContinue}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-2xl transition-all active:scale-95"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
