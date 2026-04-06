import clsx from "clsx";
import { type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient,
}: FeatureCardProps) {
  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
      <div
        className={clsx(
          "mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br",
          gradient
        )}
      >
        <Icon className="h-5 w-5 text-white" />
      </div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
