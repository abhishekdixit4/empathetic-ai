import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { featureItems, getFeatureBySlug } from "@/data/features";

const FeatureDetail = () => {
  const { slug = "" } = useParams();
  const feature = getFeatureBySlug(slug);

  if (!feature) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 pb-12 pt-28">
          <section className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-2xl">
            <h1 className="font-heading text-3xl font-bold text-foreground">Feature not found</h1>
            <p className="mt-2 text-muted-foreground">This feature page does not exist yet.</p>
            <Link
              to="/features"
              className="mt-5 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Back to Features
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const Icon = feature.icon;
  const relatedFeatures = featureItems
    .filter((item) => item.slug !== feature.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pb-12 pt-28">
        <section className="rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/20 via-white/10 to-primary/10 p-8 shadow-card backdrop-blur-2xl">
          <div className="mb-4 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-black/20 px-4 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <Icon size={20} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wide text-primary">Feature Deep Dive</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">{feature.title}</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">{feature.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {feature.highlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-foreground"
              >
                {highlight}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-foreground">Detailed Overview</h2>
          <div className="mt-4 grid gap-3">
            {feature.details.map((detail) => (
              <p
                key={detail}
                className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-muted-foreground"
              >
                {detail}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-foreground">Real-World Use Cases</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {feature.useCases.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-muted-foreground"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-foreground">Explore More Features</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {relatedFeatures.map((item) => {
              const RelatedIcon = item.icon;
              return (
                <Link
                  key={item.slug}
                  to={`/features/${item.slug}`}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:-translate-y-1 hover:border-primary/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
                    <RelatedIcon size={18} />
                  </div>
                  <p className="mt-3 font-medium text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </Link>
              );
            })}
          </div>
          <Link
            to="/features"
            className="mt-6 inline-flex rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/20"
          >
            Back to all features
          </Link>
        </section>
      </main>
    </div>
  );
};

export default FeatureDetail;
