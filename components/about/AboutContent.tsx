import Portrait from "@/components/portrait/Portrait";
import { ENGINEERING_PRINCIPLES, FEATURED_STATS, SOCIAL_LINKS } from "@/constants";

export default function AboutContent() {
  return (
    <div className="pb-24 sm:pb-32">
      <section className="grid lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-2">
        <div className="grid place-items-center overflow-hidden bg-field px-6 py-12 transition-colors duration-500">
          <Portrait confetti className="w-[min(78vw,460px)] lg:w-[min(40vw,72svh)]" />
        </div>
        <div className="band flex flex-col justify-center py-14 lg:px-[4vw]">
          <h1 className="display text-[clamp(48px,6.2vw,104px)]">
            Hi, I&apos;m Raghul.
          </h1>
          <div className="mt-8 max-w-[56ch] space-y-5 text-pretty text-[clamp(18px,1.4vw,21px)] leading-[1.5]">
            <p>
              I&apos;m a software engineer focused on building products where thoughtful architecture meets
              effortless user experience. Today at <strong>Velt</strong>, I build the backend,
              automation, and developer console. I also lead engineering on{" "}
              <a href={SOCIAL_LINKS.SUPERFLOW} target="_blank" rel="noopener noreferrer" className="ink-link font-bold">
                Superflow
              </a>
              , our website QA and monitoring product, where AI agents review sites before launch and keep
              checking them after.
            </p>
            <p>
              Previously at <strong>ZOHO Corporation</strong>, I worked on enterprise React applications and
              Java backend APIs for Zoho Desk, cutting server load by 80% with Redis caching and mentoring
              internal engineers through a custom onboarding program.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="In numbers" className="band grid grid-cols-2 gap-x-8 gap-y-12 py-20 sm:py-28 lg:grid-cols-4">
        {FEATURED_STATS.map((stat) => (
          <div key={stat.label}>
            <p className="display text-[clamp(52px,7.6vw,124px)] [font-stretch:80%]">
              {stat.value}
              {stat.suffix}
            </p>
            <p className="mt-4 font-bold">{stat.label}</p>
            <p className="text-muted-foreground">{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="band">
        <h2 className="display text-[clamp(40px,5.4vw,88px)]">How I work</h2>
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:mt-14 md:grid-cols-3">
          {ENGINEERING_PRINCIPLES.map((principle) => (
            <div key={principle.index} className="border-t-2 border-foreground pt-5">
              <h3 className="title text-[clamp(24px,2vw,30px)]">{principle.title}</h3>
              <p className="mt-4 max-w-[42ch] text-pretty text-muted-foreground">{principle.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
