const mentorResponses = {
  "I crushed it": [
    "That's what it looks like when preparation meets the moment. Remember this feeling next time doubt creeps in.",
    "Big performance. Now the question is — can you bring that same energy Tuesday? Champions don't peak once.",
    "You showed up and showed out. Write this one down. Future you needs to remember what today felt like.",
    "This is what happens when you trust yourself. Keep building on this."
  ],
  "Pretty good": [
    "Solid day. Not every game is a highlight reel — consistency is what separates good from great.",
    "You did the work today. That compounds. Keep stacking days like this.",
    "Good days add up. You're building something, even when it doesn't feel like a movie moment.",
    "Respect the process. Today was part of it."
  ],
  "It was okay": [
    "Solid day. Not every game is a highlight reel — consistency is what separates good from great.",
    "You did the work today. That compounds. Keep stacking days like this.",
    "An 'okay' day where you still showed up beats a day on the couch every time. You were out there.",
    "Not every chapter is the climax. Some days just move the story forward. That's enough."
  ],
  "Tough day": [
    "Tough days are part of the game. Every player you look up to has had days worse than this. What matters is you showed up here.",
    "You don't have to have it all figured out tonight. The fact that you reflected instead of just scrolling says more about you than any stat line.",
    "Bad games don't make bad players. Rest tonight. Tomorrow you get to choose who you are again.",
    "The ones who make it aren't the ones who never have bad days. They're the ones who come back after them."
  ],
  "I don't want to talk about it": [
    "That's okay. You don't have to talk. But you showed up here, and that says something. Rest tonight.",
    "You don't have to have it all figured out tonight. The fact that you reflected instead of just scrolling says more about you than any stat line.",
    "Bad games don't make bad players. Rest tonight. Tomorrow you get to choose who you are again.",
    "Sometimes the best thing you can do is just let it go. Tomorrow is a new day. You'll be ready."
  ]
};

export function getResponseForMood(mood) {
  const responses = mentorResponses[mood] || mentorResponses["It was okay"];
  return responses[Math.floor(Math.random() * responses.length)];
}

export default mentorResponses;
