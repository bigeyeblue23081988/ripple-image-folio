import { useLang } from "@/i18n/LanguageProvider";

import mariekePortrait from "@/assets/marieke-dermul.jpg";

/**
 * The human side: who leads Bigeye Blue, in her own words — with her portrait.
 */
export function AboutSection() {
  const { t } = useLang();

  return (
    <section id="about" className="container-wide pb-28 md:pb-40 scroll-mt-24">
      <p className="plate-label mb-10 reveal">{t.about.label}</p>

      <blockquote className="max-w-4xl text-2xl md:text-4xl lg:text-5xl leading-[1.15] tracking-tight font-semibold reveal">
        <span className="text-accent">“</span>
        {t.about.quote}
        <span className="text-accent">”</span>
      </blockquote>

      <div className="mt-12 md:mt-16 md:grid md:grid-cols-12 md:gap-x-12 md:items-end">
        <figure className="group md:col-span-5 max-w-md reveal">
          <div className="overflow-hidden bg-secondary">
            <img
              src={mariekePortrait}
              alt={t.about.photoAlt}
              width={828}
              height={1080}
              loading="lazy"
              decoding="async"
              className="w-full h-auto transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
            />
          </div>
        </figure>

        <div className="md:col-start-6 md:col-span-7 lg:col-span-6 mt-10 md:mt-0 reveal reveal-delay-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/60">
            {t.about.title}
          </p>
          <p className="mt-4 text-lg md:text-2xl font-medium leading-snug tracking-tight">
            {t.about.bio}
          </p>
          <p className="mt-6 body-copy">{t.about.body}</p>
          <a href="#contact" className="btn-quiet mt-8 inline-block">
            {t.about.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
