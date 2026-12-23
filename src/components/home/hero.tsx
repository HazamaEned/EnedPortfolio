import { Download } from "lucide-react";
import Image from "next/image";
import portrait from "@/assets/profile/benedict.jpg";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1248px] items-center gap-12 px-6 pb-16 pt-10 md:grid-cols-[1fr_minmax(0,380px)] lg:gap-20 lg:pb-20">
      <div>
        <h1 className="text-[clamp(2.625rem,6vw,4rem)] font-display leading-[1.1] tracking-[-0.015em]">{site.headline}</h1>
        <p className="mt-6 max-w-[620px] text-xl leading-normal text-body sm:text-2xl sm:leading-normal">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <ButtonLink href="#projects">See the projects</ButtonLink>
          {site.resume ? (
            <ButtonLink href={site.resume} download variant="secondary">
              <Download aria-hidden className="size-5" />
              Download resume
            </ButtonLink>
          ) : (
            <ButtonLink href={`mailto:${site.email}`} variant="secondary">
              Email me
            </ButtonLink>
          )}
        </div>
      </div>
      <Image
        src={portrait}
        alt={`${site.name} sitting on a stone wall with green hills behind`}
        preload
        sizes="(min-width: 768px) 380px, 92vw"
        className="aspect-[4/5] w-full rounded-md object-cover"
      />
    </section>
  );
}
