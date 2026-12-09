import type { ComponentType, SVGProps } from "react";
import SectionHeading from "./SectionHeading";
import { ChatIcon, CheckBadgeIcon, SparkIcon, TargetIcon } from "./icons";

type Step = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const steps: Step[] = [
  {
    title: "Choose what you want to learn",
    description: "Pick a subject, a topic or simply ask a question you have always wondered about.",
    icon: TargetIcon,
  },
  {
    title: "Hissa prepares your personalised lesson",
    description: "Your professor builds a lesson matched to your level, goals and learning style.",
    icon: SparkIcon,
  },
  {
    title: "Interact with your AI professor",
    description: "Ask questions, request examples and explore ideas until everything clicks.",
    icon: ChatIcon,
  },
  {
    title: "Test your knowledge and track progress",
    description: "Practise with tailored exercises and watch your understanding grow over time.",
    icon: CheckBadgeIcon,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lavender/25 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Your journey to mastery in four steps"
          description="Getting started with your personal AI professor is simple."
        />

        <ol className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line (desktop) */}
          <div className="pointer-events-none absolute top-8 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-primary/0 via-lavender/40 to-primary/0 lg:block" />

          {steps.map((step, index) => (
            <li key={step.title} className="group relative text-center">
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-lavender/25 bg-deep text-lavender shadow-[0_0_30px_-8px_rgb(124_58_237/0.7)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-lavender/60">
                <step.icon className="h-7 w-7" />
                <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-primary to-lavender font-display text-xs font-bold text-snow">
                  {index + 1}
                </span>
              </div>
              <div className="mt-6 rounded-3xl border border-white/[0.06] bg-navy/50 p-6 transition-colors duration-300 group-hover:border-lavender/20 group-hover:bg-navy">
                <h3 className="font-display text-lg font-semibold text-snow">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
