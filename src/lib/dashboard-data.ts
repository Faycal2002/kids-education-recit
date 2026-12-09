import type { ComponentType, SVGProps } from "react";
import {
  AtomIcon,
  CalculatorIcon,
  ChartIcon,
  CodeIcon,
  CompassIcon,
  BookIcon,
  HomeIcon,
  LandmarkIcon,
  LanguagesIcon,
  LeafIcon,
  RefreshIcon,
  SettingsIcon,
} from "@/components/icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type SidebarItem = { label: string; href: string; icon: IconComponent };

export const sidebarItems: SidebarItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { label: "Explore Subjects", href: "#subjects", icon: CompassIcon },
  { label: "My Learning", href: "#activity", icon: BookIcon },
  { label: "Revision", href: "#", icon: RefreshIcon },
  { label: "Progress", href: "#", icon: ChartIcon },
];

export const settingsItem: SidebarItem = { label: "Settings", href: "#", icon: SettingsIcon };

export type Subject = {
  name: string;
  description: string;
  topics: string[];
  icon: IconComponent;
  /** Tailwind gradient classes for the icon tile */
  accent: string;
};

export const subjects: Subject[] = [
  {
    name: "Mathematics",
    description: "From arithmetic to calculus, step by step.",
    topics: ["Algebra", "Geometry", "Calculus"],
    icon: CalculatorIcon,
    accent: "from-primary/40 to-lavender/10",
  },
  {
    name: "Physics",
    description: "Understand the laws that shape the universe.",
    topics: ["Mechanics", "Energy", "Waves"],
    icon: AtomIcon,
    accent: "from-indigo-500/40 to-lavender/10",
  },
  {
    name: "History",
    description: "Explore the events and people behind our world.",
    topics: ["Ancient", "Medieval", "Modern"],
    icon: LandmarkIcon,
    accent: "from-fuchsia-500/35 to-lavender/10",
  },
  {
    name: "Biology",
    description: "Discover how living things work.",
    topics: ["Cells", "Genetics", "Ecology"],
    icon: LeafIcon,
    accent: "from-violet-500/40 to-emerald-400/10",
  },
  {
    name: "Languages",
    description: "Read, write and speak with confidence.",
    topics: ["Grammar", "Vocabulary", "Speaking"],
    icon: LanguagesIcon,
    accent: "from-purple-500/40 to-sky-400/10",
  },
  {
    name: "Programming",
    description: "Learn to think and build like a developer.",
    topics: ["Python", "JavaScript", "Algorithms"],
    icon: CodeIcon,
    accent: "from-primary/40 to-indigo-400/10",
  },
];

export type ActivityType = "Lesson" | "Quiz" | "Revision";

export type Activity = {
  title: string;
  subject: string;
  type: ActivityType;
  time: string;
  progress: number;
};

/** Placeholder activity until real learning data exists. */
export const recentActivity: Activity[] = [
  { title: "Solving quadratic equations", subject: "Mathematics", type: "Lesson", time: "2 hours ago", progress: 75 },
  { title: "Newton's laws of motion", subject: "Physics", type: "Quiz", time: "Yesterday", progress: 100 },
  { title: "Causes of the First World War", subject: "History", type: "Lesson", time: "2 days ago", progress: 40 },
  { title: "Cell structure flashcards", subject: "Biology", type: "Revision", time: "3 days ago", progress: 60 },
];

export const promptSuggestions = [
  "Explain photosynthesis simply",
  "Help me understand fractions",
  "Teach me basic Spanish greetings",
  "What caused the French Revolution?",
];
