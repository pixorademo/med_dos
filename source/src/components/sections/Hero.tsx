import { ButtonLink } from "@/components/ui/Button";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { container } from "@/components/ui/SectionContainer";
import { images } from "@/data/images";
import { useLanguage } from "@/hooks/useLanguage";

export function Hero() {
  const { t, to } = useLanguage();
  return (
    <section aria-labelledby="hero-title" className="on-navy relative isolate overflow-hidden bg-navy">
      <div className={`${container} flex flex-col justify-center pb-10 pt-24 lg:pt-36 xl:min-h-[min(46rem,calc(100svh-var(--spacing-header)))] xl:pb-20 xl:pt-40`}>
        <div className="max-w-[38rem] xl:max-w-[min(37rem,50%)]">
          <h1 id="hero-title" className="text-white">{t.hero.title}</h1>
          <p className="mt-6 max-w-[30rem] text-lg text-white/85">{t.hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to={to("home", "capabilities")} variant="primary" onDark>{t.hero.primaryCta}</ButtonLink>
            <ButtonLink to={to("home", "partnerships")} variant="secondary" onDark>{t.hero.secondaryCta}</ButtonLink>
          </div>
        </div>
      </div>
      <ImageContainer
        image={images.hero}
        alt={t.hero.imageAlt}
        mirror
        priority
        className="-z-10 aspect-[5/4] w-full object-[92%_50%] [mask-image:linear-gradient(to_bottom,transparent,#000_22%)] sm:aspect-[16/9] lg:aspect-[21/9] xl:absolute xl:inset-0 xl:aspect-auto xl:h-full xl:object-right xl:[mask-image:none]"
      />
    </section>
  );
}
