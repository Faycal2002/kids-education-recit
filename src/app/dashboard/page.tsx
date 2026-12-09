import DashboardSection from "@/components/dashboard/DashboardSection";
import LearnPrompt from "@/components/dashboard/LearnPrompt";
import RecentActivity from "@/components/dashboard/RecentActivity";
import SubjectCard from "@/components/dashboard/SubjectCard";
import { recentActivity, subjects } from "@/lib/dashboard-data";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-8 sm:px-8 lg:py-12">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-gradient-to-br from-navy via-navy/80 to-primary/20 p-6 sm:p-10">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 animate-pulse-glow rounded-full bg-primary/30 blur-3xl" />

        <div className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-lavender/25 bg-lavender/10 px-3 py-1 text-xs font-medium text-lavender">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lavender" />
            Your AI professor is ready
          </span>
          <h1 className="mt-5 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Welcome back!
            <span className="text-gradient block">What would you like to learn today?</span>
          </h1>
          <div className="mt-8">
            <LearnPrompt />
          </div>
        </div>
      </section>

      <DashboardSection
        id="subjects"
        title="Explore subjects"
        description="Pick a subject and Hissa will guide you from the basics."
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.name} {...subject} />
          ))}
        </div>
      </DashboardSection>

      <DashboardSection
        id="activity"
        title="Recent learning activity"
        description="Pick up right where you left off."
        action={
          <button type="button" className="shrink-0 text-sm text-lavender transition-colors hover:text-snow">
            View all
          </button>
        }
      >
        <RecentActivity items={recentActivity} />
      </DashboardSection>
    </div>
  );
}
