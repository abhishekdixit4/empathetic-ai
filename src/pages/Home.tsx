import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Clock3, Lock, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import FeatureCard from "@/components/FeatureCard";

const testimonials = [
  {
    name: "ABHISHEK DIXT",
    text: "It feels like a calm, supportive space whenever I need to reset my thoughts.",
  },
  {
    name: "KRRISH RAI",
    text: "The mood-aware suggestions helped me build simple daily wellness habits.",
  },
  {
    name: "KAVYA GAMBHIR",
    text: "Beautiful design, genuinely empathetic responses, and always available when I need it.",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),_transparent_45%),radial-gradient(circle_at_85%_80%,_rgba(20,184,166,0.2),_transparent_35%),radial-gradient(circle_at_20%_70%,_rgba(139,92,246,0.25),_transparent_35%)]" />
      <Navbar />

      <main className="container mx-auto px-4 pt-28 pb-16">
        <section className="grid gap-10 rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-card backdrop-blur-2xl md:grid-cols-2 md:p-12">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-4xl font-bold leading-tight text-foreground md:text-5xl"
            >
              Your AI Companion for Mental Wellness
            </motion.h1>
            <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
              Compassionate conversations, emotional intelligence, and mindful tools in one
              premium experience designed to support your well-being every day.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/chat"
                className="rounded-2xl bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:scale-[1.02] hover:opacity-95"
              >
                Start Chat
              </Link>
              <Link
                to="/dashboard"
                className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 font-medium text-foreground transition hover:bg-white/20"
              >
                Open Dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-black/20 p-6 backdrop-blur-2xl">
            <p className="text-sm text-muted-foreground">Trusted support, 24/7</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              Your conversations are private and secure
            </h2>
            <div className="mt-6 space-y-3 text-sm text-foreground/90">
              <p>AI identifies emotional cues and responds with empathy.</p>
              <p>Personalized suggestions include breathing, journaling, and grounding.</p>
              <p>Designed for calm focus with a modern, human-centered interface.</p>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground md:text-3xl">Core Features</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              slug="emotion-ai"
              icon={Brain}
              title="Emotion Detection"
              description="Interprets mood from your words to provide context-aware emotional support."
            />
            <FeatureCard
              slug="smart-suggestions"
              icon={Sparkles}
              title="Smart Conversations"
              description="Empathetic AI replies with understanding and actionable wellness guidance."
            />
            <FeatureCard
              slug="privacy-security"
              icon={Lock}
              title="Privacy First"
              description="Built with secure design principles to keep personal reflections protected."
            />
            <FeatureCard
              slug="companion-24-7"
              icon={Clock3}
              title="24/7 Support"
              description="Always available for mindful check-ins whenever emotions feel intense."
            />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground md:text-3xl">Testimonials</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-white/20 bg-white/10 p-6 text-sm text-muted-foreground shadow-card backdrop-blur-xl"
              >
                <p>"{item.text}"</p>
                <p className="mt-4 font-medium text-foreground">{item.name}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <p className="text-center text-sm text-muted-foreground">
          © 2026 Empathia AI. Built for compassionate digital wellness.
        </p>
      </footer>
    </div>
  );
};

export default Home;
