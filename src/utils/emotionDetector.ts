type Emotion = "stressed" | "anxious" | "sad" | "happy" | "overwhelmed" | "neutral";

const emotionKeywords: Record<Emotion, string[]> = {
  stressed: ["stressed", "stress", "pressure", "burned out", "burnt out", "tense"],
  anxious: ["anxious", "anxiety", "worried", "nervous", "panic", "restless"],
  sad: ["sad", "down", "lonely", "depressed", "hopeless", "empty"],
  happy: ["happy", "grateful", "excited", "joyful", "great", "good"],
  overwhelmed: ["overwhelmed", "too much", "can't cope", "exhausted", "drained"],
  neutral: [],
};

const empathyMap: Record<Emotion, string> = {
  stressed:
    "It sounds like you are carrying a lot right now, and that can feel heavy.",
  anxious:
    "Thank you for sharing that. Anxiety can feel intense, and your feelings are valid.",
  sad: "I hear you. Feeling low can be really hard, and you are not alone in this.",
  happy:
    "I am really glad to hear this positive energy from you. That is meaningful progress.",
  overwhelmed:
    "That sounds overwhelming, and it makes sense that you are feeling this way.",
  neutral:
    "Thank you for sharing. I am here with you and ready to support you.",
};

const understandingMap: Record<Emotion, string> = {
  stressed:
    "When stress builds up, even small tasks can feel difficult to manage.",
  anxious:
    "Anxiety often pulls attention into worst-case thoughts and physical tension.",
  sad: "Low mood can make everyday moments feel harder than usual.",
  happy:
    "Moments like this can strengthen confidence and emotional resilience.",
  overwhelmed:
    "Being pulled in multiple directions can make your mind feel crowded and tired.",
  neutral:
    "Checking in with your emotions regularly can help you stay grounded.",
};

const suggestionMap: Record<Emotion, string> = {
  stressed:
    "Try a 60-second breathing reset: inhale for 4, hold for 4, exhale for 6. Then pick one small next step.",
  anxious:
    "Try the 5-4-3-2-1 grounding exercise and write one reassuring thought in a journal.",
  sad:
    "A gentle suggestion: drink some water, take a short walk, and write one kind sentence to yourself.",
  happy:
    "You can capture this feeling in a quick gratitude note so you can return to it later.",
  overwhelmed:
    "Let us slow it down: list your tasks, circle one priority, and give yourself a 5-minute pause first.",
  neutral:
    "Would you like to do a quick reflection prompt: 'What do I need most right now?'",
};

export const detectEmotion = (text: string): Emotion => {
  const normalized = text.toLowerCase();

  for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
    if (emotion === "neutral") continue;
    if (keywords.some((keyword) => normalized.includes(keyword))) {
      return emotion as Emotion;
    }
  }

  return "neutral";
};

export const createEmpatheticResponse = (message: string) => {
  const emotion = detectEmotion(message);

  return {
    emotion,
    response: [
      empathyMap[emotion],
      understandingMap[emotion],
      suggestionMap[emotion],
    ].join(" "),
  };
};
