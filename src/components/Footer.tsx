import Link from "next/link";
import Logo from "./Logo";
import { navLinks } from "@/lib/navigation";

const accountLinks = [
  { label: "Sign in", href: "#" },
  { label: "Get Started", href: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-navy/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 leading-relaxed text-muted">
            Hissa AI is your personal AI professor: teaching any subject, explaining difficult
            concepts and helping you remember what matters.
          </p>
        </div>

        <FooterColumn title="Navigate" links={navLinks} />
        <FooterColumn title="Account" links={accountLinks} />
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-muted/70 sm:flex-row sm:px-8">
          <p>© 2026 Hissa AI. All rights reserved.</p>
          <p>Learn anything, understand everything.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold tracking-wider text-snow uppercase">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-muted transition-colors hover:text-lavender">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
