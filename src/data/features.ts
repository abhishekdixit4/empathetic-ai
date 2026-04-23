import {
  Activity,
  Brain,
  Clock3,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type FeatureItem = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  details: string[];
  highlights: string[];
  useCases: string[];
};

export const featureItems: FeatureItem[] = [
  {
    slug: "emotion-ai",
    icon: Brain,
    title: "Emotion AI",
    description:
      "Advanced NLP recognizes emotional cues in your messages to better understand stress, anxiety, and positive states.",
    details: [
      "Emotion AI analyzes tone, wording, and intensity to understand how you may be feeling.",
      "It helps the assistant respond with empathy when stress or anxiety patterns are detected.",
      "Positive moments are also recognized so support can reinforce healthy habits.",
    ],
    highlights: ["Tone + context aware", "Stress signal detection", "Positive-state reinforcement"],
    useCases: [
      "When your message sounds overwhelmed, replies become slower and more calming.",
      "If anxiety words increase over days, coping prompts are prioritized automatically.",
      "When mood improves, the app encourages routine consistency and confidence.",
    ],
  },
  {
    slug: "smart-suggestions",
    icon: Sparkles,
    title: "Smart Suggestions",
    description:
      "Every response includes empathetic support and actionable ideas like breathing, journaling, and grounding.",
    details: [
      "Suggestions combine emotional support with practical next actions.",
      "The app recommends breathing, grounding, and reflection prompts based on your context.",
      "Advice is designed to be simple, doable, and immediately useful.",
    ],
    highlights: ["Actionable in 1 minute", "Adaptive recommendations", "Empathy-first language"],
    useCases: [
      "During panic moments, short breathing sets are suggested before long advice.",
      "For low-energy days, smaller tasks and micro-habits are proposed.",
      "After journaling, follow-up prompts help convert insight into action.",
    ],
  },
  {
    slug: "privacy-security",
    icon: Lock,
    title: "Privacy & Security",
    description:
      "Your conversations are private and secure with strong data protection practices and mindful product design.",
    details: [
      "Sensitive conversation data is handled with secure architecture patterns.",
      "The experience is designed with privacy-by-default principles for mental wellness use cases.",
      "Security-aware product decisions help protect trust over time.",
    ],
    highlights: ["Privacy by default", "Secure data handling", "Trust-centered design"],
    useCases: [
      "Users can share sensitive feelings with confidence in the app experience.",
      "Security-focused design reduces risk for personal mental wellness notes.",
      "Clear privacy boundaries improve long-term user trust and retention.",
    ],
  },
  {
    slug: "personalized-support",
    icon: UserRoundCheck,
    title: "Personalized Support",
    description:
      "The platform learns your patterns to deliver relevant, gentle guidance throughout your wellness journey.",
    details: [
      "Support adapts to your mood trends and interaction habits.",
      "Recommendations become more relevant as you continue using the app.",
      "Guidance remains calm, respectful, and tailored to your pace.",
    ],
    highlights: ["Pattern-aware guidance", "Habit-aware responses", "Gentle personalization"],
    useCases: [
      "If mornings are difficult, the app can prioritize start-of-day check-ins.",
      "If evening stress is common, calming routines are suggested earlier.",
      "If journaling works best for you, reflection-based prompts are surfaced more often.",
    ],
  },
  {
    slug: "mood-analytics",
    icon: Activity,
    title: "Mood Analytics",
    description:
      "Track emotional trends over time with simple visual insights to understand your daily rhythm better.",
    details: [
      "Mood history makes emotional patterns easier to understand.",
      "Trend and average indicators provide quick insight into your recent state.",
      "Visual tracking supports reflection and better self-awareness.",
    ],
    highlights: ["Clear trend visibility", "Daily rhythm insights", "Simple visual dashboard"],
    useCases: [
      "Users can identify repeating low-mood windows and plan coping strategies.",
      "Weekly trends help decide when extra rest or support is needed.",
      "Progress visibility builds confidence and consistency in self-care routines.",
    ],
  },
  {
    slug: "companion-24-7",
    icon: Clock3,
    title: "24/7 Companion",
    description:
      "Get support whenever you need it, including late-night anxiety moments and early-morning check-ins.",
    details: [
      "Support is available whenever you need to talk or reset.",
      "The assistant is helpful during both late-night stress and daytime check-ins.",
      "Consistent availability can reduce hesitation in hard moments.",
    ],
    highlights: ["Always-on support", "Low-friction access", "Reliable emotional presence"],
    useCases: [
      "Late-night anxiety can be de-escalated with immediate guided grounding.",
      "Early-morning check-ins can set focus and emotional intention for the day.",
      "Unexpected stressful events can be processed in real time instead of delayed.",
    ],
  },
  {
    slug: "safety-aware-ai",
    icon: ShieldCheck,
    title: "Safety-Aware AI",
    description:
      "Sensitive safety prompts help the assistant respond responsibly when conversations indicate crisis risk.",
    details: [
      "Safety signals are detected so responses remain responsible and cautious.",
      "When high-risk language appears, the assistant shifts to supportive and safer guidance.",
      "The goal is compassionate help while encouraging appropriate next steps.",
    ],
    highlights: ["Risk-sensitive prompts", "Responsible response flow", "Compassionate escalation"],
    useCases: [
      "When crisis-like language appears, the assistant avoids harmful or casual replies.",
      "Conversations are redirected to stabilizing steps and supportive language quickly.",
      "Users are encouraged toward safer actions and real-world support resources.",
    ],
  },
  {
    slug: "human-care-escalation",
    icon: HeartHandshake,
    title: "Human Care Escalation",
    description:
      "When needed, the app gently encourages reaching trusted people and professional care for stronger support.",
    details: [
      "In difficult moments, the app can recommend contacting trusted friends or family.",
      "It can guide users toward therapist appointments and practical support pathways.",
      "This bridges AI support with real-world human care when it matters most.",
    ],
    highlights: ["Human-first safety net", "Therapist pathway support", "Trusted contact nudges"],
    useCases: [
      "If distress is persistent, users are guided toward booking professional help.",
      "The app can suggest contacting a trusted person during emotional spikes.",
      "AI support transitions smoothly into human care when needed.",
    ],
  },
];

export const getFeatureBySlug = (slug: string) =>
  featureItems.find((feature) => feature.slug === slug);
