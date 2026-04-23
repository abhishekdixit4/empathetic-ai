import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

type FeatureCardProps = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

const FeatureCard = ({ slug, icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <Link
      to={`/features/${slug}`}
      className="group block rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-2xl shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      <p className="mt-3 text-xs font-medium text-primary">Click to view details</p>
    </Link>
  );
};

export default FeatureCard;
