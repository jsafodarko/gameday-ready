export default function ReadyScreen({ intentions, onFinish }) {
  const focusIntention = intentions?.[0] || "Give it your all";

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-6 animate-fade-in text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-8">
          <span className="text-3xl">⚡</span>
        </div>

        <h1 className="text-3xl font-bold text-white mb-4">
          You're ready. Go get it.
        </h1>

        <div className="bg-dark-card border border-gray-800 rounded-2xl px-6 py-5 mb-10">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
            Your Focus
          </p>
          <p className="text-accent text-lg font-semibold">{focusIntention}</p>
        </div>

        <button
          onClick={onFinish}
          className="bg-accent hover:bg-accent/90 text-white font-bold text-lg px-10 py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-accent/20"
        >
          Let's Go
        </button>
      </div>
    </div>
  );
}
