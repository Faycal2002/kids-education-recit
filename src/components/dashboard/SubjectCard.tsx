import { ArrowRightIcon } from "../icons";
import type { Subject } from "@/lib/dashboard-data";

export default function SubjectCard({ name, description, topics, icon: Icon, accent }: Subject) {
  return (
    <button
      type="button"
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-navy to-navy/40 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-lavender/30 hover:shadow-[0_20px_60px_-20px_rgb(124_58_237/0.55)] focus-visible:outline-2 focus-visible:outline-lavender"
    >
      <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/30" />

      <div className="relative flex items-start justify-between">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl border border-lavender/20 bg-gradient-to-br ${accent} text-lavender transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="h-6 w-6" />
        </div>
        <ArrowRightIcon className="h-5 w-5 -translate-x-2 text-lavender opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
      </div>

      <h3 className="relative mt-5 font-display text-lg font-semibold text-snow">{name}</h3>
      <p className="relative mt-1.5 text-sm leading-relaxed text-muted">{description}</p>

      <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-5">
        {topics.map((topic) => (
          <li key={topic} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-muted">
            {topic}
          </li>
        ))}
      </ul>
    </button>
  );
}
