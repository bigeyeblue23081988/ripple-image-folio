import { Figure } from "@/components/Figure";
import { useLang } from "@/i18n/LanguageProvider";

import gardenTable from "@/assets/house/garden-table.jpg";
import stairsHall from "@/assets/house/stairs-hall.jpg";

export function LocationSection() {
  const { t } = useLang();

  return (
    <section
      id="our-place"
      className="container-wide pb-36 md:pb-56 scroll-mt-24"
    >
      <p className="plate-label mb-16 md:mb-24 reveal">{t.location.label}</p>

      <div className="md:grid md:grid-cols-12 md:gap-x-12 md:gap-y-24 lg:gap-y-32">
        <Figure
          src="/images/bigeye-blue-house-frontal.webp"
          alt={t.figures.houseAlt}
          width={1188}
          height={768}
          index="01"
          caption={t.figures.houseCaption}
          className="md:col-start-2 md:col-span-10 md:row-start-1 mb-16 md:mb-0 reveal"
        />

        <Figure
          src={stairsHall}
          alt={t.figures.stairwellAlt}
          width={1920}
          height={1279}
          index="02"
          caption={t.figures.stairwellCaption}
          className="md:col-start-1 md:col-span-7 lg:col-span-8 md:row-start-2 reveal"
        />

        <div className="md:col-span-5 lg:col-span-4 md:row-start-2 self-start mt-12 md:mt-0 reveal reveal-delay-1">
          <h2 className="statement mb-6 md:mb-8">
            <strong>
              {t.location.titleStrong}
              <span className="text-accent">.</span>
            </strong>
          </h2>
          <p className="body-copy md:max-w-sm">{t.location.body}</p>
        </div>

        <Figure
          src={gardenTable}
          alt={t.figures.gardenAlt}
          width={1920}
          height={1277}
          index="03"
          caption={t.figures.gardenCaption}
          className="md:col-start-4 md:col-span-9 lg:col-start-5 lg:col-span-8 md:row-start-3 mt-16 md:mt-0 reveal"
        />
      </div>
    </section>
  );
}
