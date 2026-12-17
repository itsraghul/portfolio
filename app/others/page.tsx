import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

const FAVORITE_GAMES = [
  "Death Stranding",
  "Red Dead Redemption 2",
  "Elden Ring",
  "God of War",
  "Uncharted 4",
  "Spider-Man",
  "Ghost of Tsushima",
] as const;

export default function OthersPage() {
  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-20 pb-24">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeftIcon className="w-3.5 h-3.5" />
        Back to overview
      </Link>

      <p className="eyebrow mb-3">Secret Corner</p>
      <h1 className="display-heading text-4xl sm:text-5xl text-foreground mb-4">
        You found the hidden page.
      </h1>
      <p className="text-[16px] text-muted-foreground mb-10 leading-relaxed">
        When I&apos;m not architecting distributed systems or refining UI, these
        are the seven games that shaped my taste in storytelling and world-building.
      </p>

      <div className="apple-card p-6 sm:p-8 divide-y divide-border/60">
        {FAVORITE_GAMES.map((game, idx) => (
          <div
            key={game}
            className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
          >
            <span className="text-[15px] font-medium text-foreground">
              {game}
            </span>
            <span className="font-mono text-[12px] text-muted-foreground">
              0{idx + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
