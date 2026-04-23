import Navbar from "@/components/Navbar";

const meditations = [
  {
    title: "2-Minute Grounding Breath",
    video: "https://www.youtube.com/embed/inpok4MKVLM",
  },
  {
    title: "Mindful Body Scan",
    video: "https://www.youtube.com/embed/ZToicYcHIOU",
  },
  {
    title: "Calm Evening Reset",
    video: "https://www.youtube.com/embed/aEqlQvczMJQ",
  },
  {
    title: "Focus and Clarity Session",
    video: "https://www.youtube.com/embed/ausxoXBrmWs",
  },
];

const Meditation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pb-12 pt-28">
        <section className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-2xl">
          <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Guided Meditation</h1>
          <p className="mt-2 text-muted-foreground">Pick a short practice that matches how you feel right now.</p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {meditations.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-card backdrop-blur-xl"
            >
              <h2 className="text-lg font-semibold text-foreground">{item.title}</h2>
              <div className="mt-4 overflow-hidden rounded-xl border border-white/15">
                <iframe
                  src={item.video}
                  title={item.title}
                  className="h-56 w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Meditation;
