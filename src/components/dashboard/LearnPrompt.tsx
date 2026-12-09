"use client";

import { useState, type FormEvent } from "react";
import { SendIcon, SparkIcon } from "../icons";
import { promptSuggestions } from "@/lib/dashboard-data";

/** The main "what do you want to learn" input. AI is not connected yet. */
export default function LearnPrompt() {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const topic = value.trim();
    if (!topic) return;
    setSubmitted(topic);
    setValue("");
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="group relative flex items-center gap-2 rounded-2xl border border-lavender/20 bg-deep/80 p-2 shadow-[0_0_40px_-12px_rgb(124_58_237/0.6)] transition-all focus-within:border-lavender/60 focus-within:shadow-[0_0_50px_-8px_rgb(124_58_237/0.8)]"
      >
        <SparkIcon className="ml-3 hidden h-5 w-5 shrink-0 text-lavender sm:block" />
        <label htmlFor="learn-input" className="sr-only">
          What would you like to learn?
        </label>
        <input
          id="learn-input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. Explain black holes like I'm 12…"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-snow placeholder:text-muted/60 focus:outline-none sm:text-lg"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-violet-500 px-4 py-3 text-sm font-medium text-snow transition-all hover:shadow-[0_0_24px_-4px_rgb(124_58_237/0.9)] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
        >
          <span className="hidden sm:inline">Start lesson</span>
          <SendIcon className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {promptSuggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setValue(suggestion)}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-lavender/40 hover:text-snow"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-4 min-h-6 text-sm text-lavender">
        {submitted && (
          <>
            Hissa will soon prepare a lesson on <span className="font-medium text-snow">“{submitted}”</span>.
            AI lessons are coming soon.
          </>
        )}
      </p>
    </div>
  );
}
