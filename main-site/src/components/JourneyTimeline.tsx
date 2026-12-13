import { ScrollReveal } from "@/components/ScrollReveal";
import { journey } from "@/content/content";

/** "Parmar Properties Journey" timeline on the About page. */
export const JourneyTimeline = () => (
  <section id="journey" className="bg-white py-12 md:py-20 px-6 md:px-16 border-b border-black/5">
    <div className="max-w-6xl mx-auto">
      <ScrollReveal direction="up" delay={0} className="text-center mb-12 md:mb-16">
        <p className="text-xs md:text-sm font-semibold tracking-[0.15em] uppercase text-black/40 mb-4">{journey.eyebrow}</p>
        <h2 className="text-[32px] md:text-[46px] text-black leading-[1.1] mb-4">{journey.heading}</h2>
        <p className="text-base text-black/60 max-w-2xl mx-auto">{journey.intro}</p>
      </ScrollReveal>

      <ol className="relative border-l-2 border-black/10 md:border-l-0 md:grid md:grid-cols-3 md:gap-x-10 md:gap-y-14">
        {journey.milestones.map((m, i) => (
          <li key={m.title} className="relative pl-8 pb-10 md:pl-0 md:pb-0">
            <ScrollReveal direction="up" delay={i * 80}>
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-[#C5282F] ring-4 ring-white md:static md:block md:mb-4"
              />
              <p className="text-[28px] md:text-[36px] font-medium tracking-[-0.04em] text-black leading-none mb-2">{m.year}</p>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-black mb-1.5">{m.title}</h3>
              <p className="text-[15px] text-black/60 leading-relaxed">{m.text}</p>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
