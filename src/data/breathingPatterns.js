export const breathingPattern = {
  inhale: 4,
  holdIn: 4,
  exhale: 4,
  holdOut: 4,
};

export const durationOptions = [
  { label: "60 sec", seconds: 60 },
  { label: "3 min", seconds: 180 },
  { label: "10 min", seconds: 600 },
];

export const moodBreathingMessages = {
  nervous: {
    intro: "Let's slow everything down.",
    cue: "Your nerves are energy. Let's channel it.",
  },
  overthinking: {
    intro: "Clear your mind. One breath at a time.",
    cue: "Stop thinking. Start breathing.",
  },
  confident: {
    intro: "Lock in. Stay sharp.",
    cue: "Channel that confidence into focus.",
  },
  tired: {
    intro: "Wake your body up. Breathe with purpose.",
    cue: "Energy comes from within. Pull it out.",
  },
  angry: {
    intro: "Use it. Don't let it use you.",
    cue: "Turn that fire into fuel.",
  },
};
