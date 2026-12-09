import type { ComponentType, SVGProps } from "react";

export type Feature = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export default function FeatureCard({ title, description, icon: Icon }: Feature) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-navy to-navy/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lavender/30 hover:shadow-[0_20px_60px_-20px_rgb(124_58_237/0.55)]">
      {/* Hover glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/30" />

      <div className="relative">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-lavender/20 bg-gradient-to-br from-primary/30 to-lavender/10 text-lavender transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-6 font-display text-xl font-semibold text-snow">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{description}</p>
      </div>
    </article>
  );
}
