import { ClockIcon } from "../icons";
import type { Activity, ActivityType } from "@/lib/dashboard-data";

const typeStyles: Record<ActivityType, string> = {
  Lesson: "bg-primary/15 text-lavender",
  Quiz: "bg-emerald-400/10 text-emerald-300",
  Revision: "bg-sky-400/10 text-sky-300",
};

export default function RecentActivity({ items }: { items: Activity[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-muted">
        No learning activity yet. Start your first lesson above!
      </div>
    );
  }

  return (
    <ul className="divide-y divide-white/[0.06] overflow-hidden rounded-3xl border border-white/[0.07] bg-navy/50">
      {items.map((item) => (
        <li key={item.title}>
          <ActivityRow {...item} />
        </li>
      ))}
    </ul>
  );
}

function ActivityRow({ title, subject, type, time, progress }: Activity) {
  const done = progress >= 100;

  return (
    <div className="flex flex-col gap-4 p-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:gap-6">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeStyles[type]}`}>{type}</span>
          <span className="text-xs text-muted">{subject}</span>
        </div>
        <p className="mt-2 truncate font-medium text-snow">{title}</p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted/80">
          <ClockIcon className="h-3.5 w-3.5" />
          {time}
        </p>
      </div>

      <div className="flex items-center gap-4 sm:w-64">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-muted">
            <span>{done ? "Completed" : "Progress"}</span>
            <span className="text-lavender">{progress}%</span>
          </div>
          <div
            className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${title} progress`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-lavender"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          className="shrink-0 rounded-full border border-lavender/25 px-3.5 py-1.5 text-xs font-medium text-snow transition-colors hover:border-lavender/60 hover:bg-white/5"
        >
          {done ? "Review" : "Continue"}
        </button>
      </div>
    </div>
  );
}
