import Link from "next/link";

export default function Logo({ href = "#home" }: { href?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5" aria-label="Hissa AI home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-lavender shadow-[0_0_20px_-4px_rgb(124_58_237/0.8)] transition-transform duration-300 group-hover:rotate-6">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 3 2.5 8 12 13l9.5-5L12 3Z"
            fill="#F8FAFC"
          />
          <path
            d="M6 10.5v4.2c0 1.6 2.7 3.3 6 3.3s6-1.7 6-3.3v-4.2"
            stroke="#F8FAFC"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="20" cy="15" r="1.4" fill="#F8FAFC" />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-snow">
        Hissa <span className="text-lavender">AI</span>
      </span>
    </Link>
  );
}
