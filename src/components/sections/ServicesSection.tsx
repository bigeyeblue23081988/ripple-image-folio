import { useLang } from "@/i18n/LanguageProvider";

/**
 * Services: six short, concrete things people can ask us for.
 */
export function ServicesSection() {
  const { t } = useLang();

  return (
    <section
      id="services"
      className="container-wide pb-28 md:pb-40 scroll-mt-24"
      aria-label={t.services.ariaLabel}
    >
      <div className="md:grid md:grid-cols-12 gap-y-10">
        <div className="md:col-start-2 md:col-span-10">
          <p className="plate-label mb-8 reveal">{t.services.label}</p>
          <h2 className="statement text-3xl md:text-5xl lg:text-6xl reveal">
            <strong>
              {t.services.title}
              <span className="text-accent">.</span>
            </strong>
          </h2>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/80 reveal">
            {t.services.lead}
          </p>
        </div>

        <ul className="md:col-start-2 md:col-span-10 mt-10 md:mt-14 grid gap-x-12 gap-y-8 md:gap-y-12 sm:grid-cols-2 lg:grid-cols-3 reveal reveal-delay-1">
          {t.services.items.map((item) => (
            <li key={item.title} className="border-t border-foreground/20 pt-5">
              <h3 className="text-lg md:text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 body-copy">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
