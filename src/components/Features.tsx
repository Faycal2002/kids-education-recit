import FeatureCard, { type Feature } from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { BookIcon, BrainIcon, ChatIcon, CheckBadgeIcon, GlobeIcon, TargetIcon } from "./icons";

const features: Feature[] = [
  {
    title: "Learn Anything",
    description:
      "From algebra to art history, explore any subject with a professor who knows them all.",
    icon: BookIcon,
  },
  {
    title: "Personalised Teaching",
    description:
      "Lessons adapt to your level, pace and goals, so every explanation fits the way you think.",
    icon: TargetIcon,
  },
  {
    title: "Interactive Conversations",
    description:
      "Ask questions, challenge ideas and go deeper. Learning feels like talking to a real mentor.",
    icon: ChatIcon,
  },
  {
    title: "Smart Assessments",
    description:
      "Tailored exercises and quizzes evaluate your understanding and show exactly where to improve.",
    icon: CheckBadgeIcon,
  },
  {
    title: "Memorisation & Revision",
    description:
      "Smart revision sessions help you retain key facts and concepts for the long term.",
    icon: BrainIcon,
  },
  {
    title: "Multilingual Learning",
    description:
      "Learn in the language you are most comfortable with, or practise a new one along the way.",
    icon: GlobeIcon,
  },
];

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="pointer-events-none absolute top-1/3 left-0 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to truly understand"
          description="Hissa combines the patience of a great teacher with the power of AI, giving you a learning experience built entirely around you."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
