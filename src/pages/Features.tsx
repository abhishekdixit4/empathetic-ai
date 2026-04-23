import Navbar from "@/components/Navbar";
import FeatureCard from "@/components/FeatureCard";
import { featureItems } from "@/data/features";

const Features = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pb-16 pt-28">
        <section className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-2xl md:p-10">
          <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">
            Platform Features
          </h1>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Empathia AI combines emotional intelligence, thoughtful conversation design, and
            secure architecture to create a modern mental wellness experience.
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featureItems.map((feature) => (
            <FeatureCard
              key={feature.title}
              slug={feature.slug}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </section>

        <section className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-foreground">Built for demo-ready impact</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Fast first response",
                text: "AI replies stream in real-time so users feel immediate emotional support.",
              },
              {
                title: "Action-oriented guidance",
                text: "Each response ends with one practical next step users can do instantly.",
              },
              {
                title: "Premium visual quality",
                text: "Glassmorphism layout, smooth transitions, and responsive design across devices.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-muted-foreground"
              >
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="mt-2">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-foreground">How this helps in real life</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              "Emotion AI helps identify emotional tone before advice is offered.",
              "Smart suggestions encourage practical habits you can apply immediately.",
              "Strong privacy posture keeps sensitive reflections protected.",
              "Personalized support improves over time through your interactions.",
            ].map((item) => (
              <p
                key={item}
                className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-muted-foreground"
              >
                {item}
              </p>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-8">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          © 2026 Empathia AI. Supporting mental wellness through empathetic technology.
        </div>
      </footer>
    </div>
  );
};

export default Features;
