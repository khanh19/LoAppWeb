import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useT } from "@/lib/i18n";
import c1 from "@/assets/discover-restaurants.png.asset.json";
import c2 from "@/assets/discover-cafes.png.asset.json";
import c3 from "@/assets/discover-bars.png.asset.json";
import c4 from "@/assets/discover-brunch.png.asset.json";
import c5 from "@/assets/discover-events.png.asset.json";
import c6 from "@/assets/discover-hidden.png.asset.json";

function Tile({
  tile,
  index,
}: {
  tile: { src: string; alt: string; label: string; aspectClass?: string };
  index: number;
}) {
  return (
    <Reveal delay={index * 0.06} className="mb-4 break-inside-avoid md:mb-6">
      <div className={`group relative overflow-hidden rounded-3xl ${tile.aspectClass ?? ""}`}>
        <img
          src={tile.src}
          alt={tile.alt}
          loading="lazy"
          className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute bottom-4 left-4 translate-y-2 text-lg font-semibold text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {tile.label}
        </span>
      </div>
    </Reveal>
  );
}

export function Collage() {
  const { t } = useT();
  const tiles = [
    { src: c1.url, alt: "Intimate fine-dining booth in a Vietnamese restaurant", label: t.collage.tiles.restaurants },
    { src: c2.url, alt: "Ollin café storefront in Saigon", label: t.collage.tiles.cafes, aspectClass: "aspect-[3/2]" },
    { src: c3.url, alt: "Saigon Bodega bar and night club at night", label: t.collage.tiles.bars },
    { src: c4.url, alt: "Vietnamese food bowl with fresh herbs", label: t.collage.tiles.brunch },
    { src: c5.url, alt: "A by T.U.N.C lounge space in Saigon", label: t.collage.tiles.events },
    { src: c6.url, alt: "Historic Cafe Giang storefront in Hanoi", label: t.collage.tiles.hidden },
  ];

  return (
    <section id="explore" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {t.collage.eyebrow}
          </p>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {t.collage.title_a}
            <br />
            {t.collage.title_b}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">{t.collage.copy}</p>
        </Reveal>

        <div className="columns-2 gap-4 md:columns-3 md:gap-6">
          {tiles.map((tile, i) => (
            <Tile key={tile.label} tile={tile} index={i} />
          ))}
          <Reveal delay={0.36} className="mb-4 break-inside-avoid md:mb-6">
            <div className="group flex aspect-square flex-col justify-between overflow-hidden rounded-3xl bg-muted p-6 transition-transform duration-500 hover:scale-[1.02] md:p-8">
              <div>
                <p className="text-5xl font-extrabold tracking-tight text-foreground md:text-6xl">
                  100+
                </p>
                <p className="mt-2 text-base font-medium leading-snug text-muted-foreground">
                  {t.collage.moreCopy}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  {t.collage.exploreLabel}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/10 text-foreground transition-colors duration-300 group-hover:bg-foreground/20">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
