import { useLang } from "@/i18n/LanguageProvider";

import rainbowNation from "@/assets/rainbow-nation.jpg";
import prideIsProtest from "@/assets/pride-is-protest.jpg";
import popsong from "@/assets/european-citizen-popsong.jpg";
import jongEenzaam from "@/assets/jong-en-eenzaam.jpg";
import jongZiek from "@/assets/jong-en-onzichtbaar-ziek.jpg";
import jongThuis from "@/assets/jong-en-op-zoek-naar-een-thuis.jpg";

// Same order as t.work.series.items.
const seriesImages = [jongThuis, jongZiek, jongEenzaam];

// Same order as t.work.items. Portrait poster next to the original landscape
// poster at the same height, then a smaller still with its text beside it.
const projects = [
  {
    image: rainbowNation,
    article: "md:col-span-4",
    frame: "aspect-[4/5]",
  },
  {
    image: prideIsProtest,
    article: "md:col-span-8",
    // Height of the 4/5 poster beside it: 1.25 x half of (width - one gap).
    frame: "aspect-[8/5] md:aspect-auto md:h-0 md:pb-[calc((100%-2rem)*0.625)]",
  },
  {
    image: popsong,
    article: "md:col-span-12 md:grid md:grid-cols-12 md:items-end md:gap-x-8",
    frame: "aspect-[3/2] md:col-span-5",
  },
];

const delays = ["", "reveal-delay-1", "reveal-delay-2"];

const coverClass =
  "w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]";

/** The broadcaster, as a small dark label. */
function Channel({ name }: { name: string }) {
  return (
    <span className="inline-block bg-ink px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-ink-foreground">
      {name}
    </span>
  );
}

/** Where to watch or read more. */
function Links({ links }: { links: readonly { href: string; label: string }[] }) {
  return (
    <p className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="btn-quiet"
        >
          {link.label}
        </a>
      ))}
    </p>
  );
}

/**
 * Work: the "Jong &" series for VRT MAX first, then the single projects.
 */
export function WorkSection() {
  const { t } = useLang();
  const { series } = t.work;

  return (
    <section id="work" className="container-wide pb-28 md:pb-40 scroll-mt-24">
      <p className="plate-label mb-10 reveal">{t.work.label}</p>

      <h2 className="statement text-4xl md:text-6xl lg:text-7xl mb-12 md:mb-20 reveal">
        <strong>
          {t.work.title}
          <span className="text-accent">.</span>
        </strong>
      </h2>

      <div className="mb-8 md:mb-12 md:grid md:grid-cols-12 md:items-end md:gap-x-8 reveal">
        <div className="md:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/60">
            {series.meta}
          </p>
          <h3 className="mt-2 text-3xl md:text-5xl font-bold tracking-tight">
            {series.title}
          </h3>
        </div>
        <p className="mt-3 md:mt-0 md:col-span-5 text-base md:text-lg leading-relaxed text-foreground/80">
          {series.text}
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-3 md:gap-8">
        {series.items.map((item, i) => (
          <article key={item.title} className={`group reveal ${delays[i]}`}>
            <div className="overflow-hidden bg-secondary">
              <img
                src={seriesImages[i]}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={`aspect-[9/13] ${coverClass}`}
              />
            </div>
            {/* Scales with the column so the longest title stays on one line. */}
            <h4 className="mt-5 text-xl md:text-[clamp(15px,2vw,24px)] md:leading-8 md:whitespace-nowrap font-bold tracking-tight">
              {item.title}
            </h4>
            <p className="mt-3 leading-none">
              <Channel name={item.channel} />
            </p>
            <p className="mt-3 body-copy">{item.text}</p>
            {"links" in item && <Links links={item.links} />}
          </article>
        ))}
      </div>

      <div className="mt-20 md:mt-32 grid gap-14 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
        {t.work.items.map((item, i) => {
          const { image, article, frame } = projects[i];
          return (
            <article key={item.title} className={`group reveal ${article}`}>
              <div className={`relative overflow-hidden bg-secondary ${frame}`}>
                <img
                  src={image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full ${coverClass}`}
                />
              </div>
              <div className={i === 2 ? "mt-5 md:mt-0 md:col-span-6" : "mt-5"}>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/60">
                  {"channel" in item && <Channel name={item.channel} />}
                  {item.meta}
                </p>
                <p className="mt-3 body-copy md:max-w-lg">{item.text}</p>
                {"links" in item && <Links links={item.links} />}
              </div>
            </article>
          );
        })}
      </div>

      <a href="#contact" className="btn-quiet mt-12 md:mt-16 inline-block reveal">
        {t.work.cta}
      </a>
    </section>
  );
}
