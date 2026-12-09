import Button from "./Button";
import ProfessorVisual from "./ProfessorVisual";
import { ArrowRightIcon, PlayIcon } from "./icons";

const subjects = ["Mathematics", "Physics", "History", "Languages", "Biology", "Coding"];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Background decoration */}
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-lavender/25 bg-lavender/10 px-4 py-1.5 text-xs font-medium text-lavender">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lavender" />
            The future of personal learning
          </span>

          <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Meet Your <span className="text-gradient">Personal AI Professor</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
            Learn anything, understand everything. Your personal AI professor is always ready to
            teach you.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button href="/dashboard" size="lg" className="w-full sm:w-auto">
              Start Learning
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="#features" variant="secondary" size="lg" className="w-full sm:w-auto">
              <PlayIcon className="h-4 w-4 text-lavender" />
              Explore Hissa
            </Button>
          </div>

          <div className="mt-12">
            <p className="text-xs tracking-widest text-muted/70 uppercase">Learn any subject</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
              {subjects.map((subject) => (
                <li
                  key={subject}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-muted"
                >
                  {subject}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ProfessorVisual />
      </div>
    </section>
  );
}
