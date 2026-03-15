const athleteStories = {
  positive: [
    {
      name: "Steph Curry",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=SC",
      quote: "I was the smallest kid on every team I played on. Every coach said I was too small. I used that as fuel. Now they measure the court in my range.",
      moment: "Got told he'd never make it at every level — and proved them wrong every single time."
    },
    {
      name: "Kobe Bryant",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=KB",
      quote: "The moment you give up is the moment you let someone else win. I never gave anyone that satisfaction.",
      moment: "Won a championship after tearing his Achilles — because he refused to let the story end on someone else's terms."
    }
  ],
  negative: [
    {
      name: "Kobe Bryant",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=KB",
      quote: "I missed more than 9,000 shots in my career. I lost almost 300 games. I failed over and over and over again in my life. And that is why I succeed.",
      moment: "Had one of the worst shooting nights in playoff history — then came back and dropped 45 the next game."
    },
    {
      name: "Chris Paul",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=CP",
      quote: "I was told I'd never make it because of my size. I just outworked everyone. Every single day, I chose to bet on myself.",
      moment: "Got cut from his varsity team as a sophomore. Used that rejection to become one of the greatest point guards ever."
    },
    {
      name: "Jaylen",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=JB",
      quote: "I was ready to quit in 8th grade. I wasn't the best player, I wasn't getting minutes, and it felt like nobody believed in me. My uncle told me — 'You don't quit on bad days. That's when you find out who you are.'",
      moment: "Almost walked away from the game. Came back the next season, made the starting lineup, and never looked back."
    }
  ],
  neutral: [
    {
      name: "LeBron James",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=LJ",
      quote: "Every day you have to decide. Are you going to be average, or are you going to put in the work that nobody sees? The choice is yours.",
      moment: "Showed up to the gym at 5 AM even after winning championships — because consistency is the real superpower."
    },
    {
      name: "A'ja Wilson",
      image: "https://placehold.co/80x80/1a1a1a/FF6B2B?text=AW",
      quote: "Good days don't build you. They confirm you. It's the days in between — the 'just okay' days — where the work gets done.",
      moment: "Stacked hundreds of 'regular' days in the gym to build a career that looks extraordinary."
    }
  ]
};

export function getStoryForMood(mood) {
  let pool;
  if (mood === "I crushed it") {
    pool = athleteStories.positive;
  } else if (mood === "Tough day" || mood === "I don't want to talk about it") {
    pool = athleteStories.negative;
  } else {
    pool = athleteStories.neutral;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export default athleteStories;
