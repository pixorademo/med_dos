import { ButtonLink } from "@/components/ui/Button";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { container } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

/** Approved hero scale (docs/design-system.md 2.2): mobile, tablet (640px) and desktop (1024px). */
const titleSize = {
  ar: "text-[2rem] leading-[1.45] sm:text-[2.5625rem] sm:leading-[1.42] lg:text-[3.125rem] lg:leading-[1.4]",
  en: "text-[2.125rem] leading-[1.15] sm:text-[2.8125rem] sm:leading-[1.12] lg:text-[3.5rem] lg:leading-[1.1]",
};

/**
 * Home first screen: navy band with the message and both calls to action at the inline start, and the
 * render as a separate image at the end. Its capsule crop is the only one on the whole website.
 * The crop is 4:5 at every width: the render's products sit in its right half, so a wide crop would
 * leave a third of the shape empty. On phones the image is centred under the buttons.
 */
export function Hero() {
  const { t, to, lang } = useLanguage();
  return (
    <section aria-labelledby="hero-title" className="on-navy bg-navy">
      <div
        className={`${container} grid items-center gap-12 pb-12 pt-16 md:grid-cols-12 md:gap-8 md:pb-16 md:pt-20 lg:min-h-[40rem] lg:pb-24 lg:pt-36 xl:pt-28`}
      >
        <div className="max-w-[38rem] md:col-span-6 lg:col-span-7 lg:max-w-none">
          <h1 id="hero-title" className={`text-white ${titleSize[lang]}`}>{t.hero.title}</h1>
          <p className="lead mt-4 max-w-[28rem] text-balance text-white/85 lg:mt-6">{t.hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to={to("home", "capabilities")} variant="primary" onDark className="w-full whitespace-nowrap sm:w-auto">
              {t.hero.primaryCta}
            </ButtonLink>
            <ButtonLink to={to("home", "partnerships")} variant="secondary" onDark className="w-full whitespace-nowrap sm:w-auto">
              {t.hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>
        <ImageContainer
          image={images.hero}
          alt={t.hero.imageAlt}
          priority
          sizes="(width >= 80rem) 27rem, (width >= 64rem) 24rem, (width >= 48rem) 44vw, 17rem"
          className="aspect-[4/5] w-full max-w-[17rem] justify-self-center rounded-pill bg-navy-deep md:col-span-6 md:max-w-none md:justify-self-end lg:col-span-5 lg:max-w-[24rem] xl:max-w-[27rem]"
        />
      </div>
    </section>
  );
}
