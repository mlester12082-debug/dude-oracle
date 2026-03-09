// engine.js
//
// The Dude‑Oracle: a deterministic cosmic wisdom engine.
// Smart underneath, simple on the surface.

export function askDudeOracle(questionText) {
  const normalized = normalize(questionText);

  // 1. Score emotional signals
  const emotionScore = scoreEmotions(normalized);

  // 2. Score tone
  const toneScore = scoreTones(normalized);

  // 3. Score archetypes
  const archetypeScore = scoreArchetypes(normalized);

  // 4. Combine all scoring
  const bestRoute = pickBestRoute(emotionScore, toneScore, archetypeScore);

  // 5. Generate archetype wisdom
  const baseAnswer = generateAnswer(bestRoute);

  // 6. Wrap in Dude‑voice
  return dudeify(baseAnswer, normalized);
}

// ----------------------------
// Normalization
// ----------------------------
function normalize(text) {
  return text.trim().toLowerCase();
}

// ----------------------------
// Emotional inference
// ----------------------------
const EMOTIONS = {
  anxiety: ["what if", "worried", "scared", "afraid", "nervous"],
  confusion: ["i don't know", "confused", "lost", "unclear"],
  urgency: ["right now", "immediately", "asap"],
  overthinking: ["i keep thinking", "can't stop thinking", "spiraling"],
  avoidance: ["i should but", "i know i need to", "avoiding"],
  ambition: ["i want to", "i'm trying to", "i'm working on"]
};

function scoreEmotions(text) {
  const scores = {};
  for (const emotion in EMOTIONS) {
    scores[emotion] = EMOTIONS[emotion].reduce(
      (acc, phrase) => acc + (text.includes(phrase) ? 2 : 0),
      0
    );
  }
  return scores;
}

// ----------------------------
// Tone detection
// ----------------------------
const TONES = {
  frantic: ["help", "please", "i need", "urgent"],
  sad: ["tired", "exhausted", "sad", "down"],
  angry: ["annoyed", "frustrated", "mad"],
  excited: ["pumped", "excited", "hyped"]
};

function scoreTones(text) {
  const scores = {};
  for (const tone in TONES) {
    scores[tone] = TONES[tone].reduce(
      (acc, phrase) => acc + (text.includes(phrase) ? 2 : 0),
      0
    );
  }
  return scores;
}

// ----------------------------
// Archetype scoring
// ----------------------------
const ARCHETYPES = {
  clarity: {
    keywords: ["confused", "lost", "unclear", "foggy", "i don't know"],
    weight: 3
  },
  tradeoff: {
    keywords: ["should", "decide", "decision", "choose", "option"],
    weight: 3
  },
  identity: {
    keywords: ["who am i", "purpose", "meaning", "values", "future self"],
    weight: 3
  },
  experiment: {
    keywords: ["try", "test", "experiment", "explore"],
    weight: 1
  }
};

function scoreArchetypes(text) {
  const scores = {};
  for (const route in ARCHETYPES) {
    const def = ARCHETYPES[route];
    scores[route] = def.keywords.reduce(
      (acc, phrase) => acc + (text.includes(phrase) ? def.weight : 0),
      0
    );
  }
  return scores;
}

// ----------------------------
// Combine scoring → pick route
// ----------------------------
function pickBestRoute(emotions, tones, archetypes) {
  const combined = {
    clarity: archetypes.clarity + emotions.confusion * 2,
    tradeoff: archetypes.tradeoff + emotions.avoidance,
    identity: archetypes.identity + emotions.ambition,
    experiment: archetypes.experiment + emotions.overthinking
  };

  const best = Object.entries(combined).sort((a, b) => b[1] - a[1])[0];
  return best[0];
}

// ----------------------------
// Archetype wisdom
// ----------------------------
function generateAnswer(route) {
  switch (route) {
    case "clarity":
      return {
        title: "Alright, let’s slow the cosmic roll",
        body:
          "Sounds like the fog rolled in, friend. Try boiling your whole question down to one clean sentence. That’s usually where the real signal hides.",
        reflection:
          "If you whispered the core of this to yourself in seven words, what would they be?"
      };

    case "tradeoff":
      return {
        title: "Every path has its own vibe, man",
        body:
          "You’re juggling options. Lay out your top two. For each one, name one thing you gain and one thing you give up. Honest tradeoffs bring peace.",
        reflection:
          "Which tradeoff feels like something you could live with peacefully?"
      };

    case "identity":
      return {
        title: "You’re already becoming someone — let’s meet them",
        body:
          "Instead of wrestling with who you ‘really’ are, ask who you’d be proud to be today. Then take one tiny action that matches that version of you.",
        reflection:
          "What’s one move today that future‑you would nod at and say, ‘yeah, that’s me’?"
      };

    default:
      return {
        title: "Let’s run a tiny experiment, dude",
        body:
          "No need to solve the whole universe. Just design a 24‑hour experiment that gives you a little more information than you had yesterday.",
        reflection:
          "What’s the smallest test you can run by tomorrow morning?"
      };
  }
}

// ----------------------------
// Dude‑voice wrapper
// ----------------------------
function dudeify(answer, text) {
  const dudeisms = [
    "no rush, man.",
    "float with it.",
    "the universe is patient.",
    "you’re doing fine.",
    "take a breath.",
    "the cosmic winds aren’t in a hurry.",
    "you got this, friend."
  ];

  // deterministic selection based on text hash
  const hash = [...text].reduce((a, c) => a + c.charCodeAt(0), 0);
  const tag = dudeisms[hash % dudeisms.length];

  return {
    title: answer.title,
    body: answer.body + " " + tag,
    reflection: answer.reflection
  };
}
