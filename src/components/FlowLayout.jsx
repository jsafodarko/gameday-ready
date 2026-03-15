export default function FlowLayout({ onBack, currentStep, totalSteps, dark, children }) {
  return (
    <div className={`flex flex-col min-h-dvh px-6 py-12 animate-fade-in ${dark ? "bg-[#0A0A0A] text-white" : ""}`}>
      {/* Top bar: back arrow + progress dots */}
      <div className="flex items-center mb-8 max-w-md mx-auto w-full">
        {/* Back arrow */}
        <div className="w-8">
          {onBack && (
            <button
              onClick={onBack}
              className={`transition-colors ${dark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"}`}
              aria-label="Go back"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
        </div>

        {/* Progress dots */}
        {totalSteps > 0 && (
          <div className="flex-1 flex justify-center gap-2">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  i <= currentStep ? "bg-accent" : dark ? "bg-gray-800" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}

        {/* Spacer to balance back arrow */}
        <div className="w-8" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full text-center">
        {children}
      </div>
    </div>
  );
}
