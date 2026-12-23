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
    <div className="band pb-24 pt-12 sm:pb-32 sm:pt-20">
      <h1 className="display max-w-[12ch] text-[clamp(48px,8vw,128px)]">You found the hidden page.</h1>
      <p className="mt-8 max-w-[52ch] text-pretty text-[clamp(18px,1.4vw,21px)] text-muted-foreground">
        When I&apos;m not architecting distributed systems or refining UI, these are the seven games that
        shaped my taste in storytelling and world-building.
      </p>
      <ul className="mt-14 border-b border-border">
        {FAVORITE_GAMES.map((game) => (
          <li key={game} className="title border-t border-border py-5 text-[clamp(28px,4vw,60px)] [font-stretch:88%]">
            {game}
          </li>
        ))}
      </ul>
    </div>
  );
}
