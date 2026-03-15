export default function UnlockScreen({ onFinish }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-6 animate-fade-in text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-8">
          <svg
            className="w-8 h-8 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-white mb-4">
          You did the work.
        </h1>
        <p className="text-xl text-gray-400 mb-10">Now go be a kid.</p>

        <button
          onClick={onFinish}
          className="bg-accent hover:bg-accent/90 text-white font-bold text-lg px-10 py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-accent/20"
        >
          Done
        </button>
      </div>
    </div>
  );
}
