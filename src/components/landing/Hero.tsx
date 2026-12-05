import { motion } from "framer-motion";
import logo from "@/assets/lo-logo.png";
import heroFood from "@/assets/hero-food-pattern.svg";
import { StoreButtons } from "./StoreButtons";
import BlurText from "./BlurText";
import ShinyText from "./ShinyText";
import { useT } from "@/lib/i18n";

export function Hero() {
  const { t, lang, setLang } = useT();
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-ink md:min-h-[115vh]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-repeat"
        style={{
          backgroundImage: `url(${heroFood})`,
          backgroundSize: "625px 535px",
        }}
      />
      {/* subtle blue glow behind the phone frame */}

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pt-28 pb-16 md:grid-cols-2 md:items-end md:px-8">
        {/* Left: copy */}
        <div className="text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/5 px-4 py-1.5 backdrop-blur-sm"
          >
            <ShinyText
              key={`badge-${lang}`}
              text={t.hero.badge}
              speed={4}
              color="#ffffffaa"
              shineColor="#ffffff"
              className="text-xs font-semibold tracking-wide uppercase"
            />
          </motion.div>

          <h1 className="text-6xl leading-[0.92] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            <BlurText
              key={`h1a-${lang}`}
              text={t.hero.h1_a}
              as="span"
              delay={90}
              className="block"
            />
            <BlurText
              key={`h1b-${lang}`}
              text={t.hero.h1_b}
              as="span"
              delay={90}
              stepDuration={0.4}
              className="block"
            />
          </h1>

          <BlurText
            key={`sub-${lang}`}
            text={t.hero.sub}
            delay={30}
            className="mt-6 max-w-md text-lg font-medium text-primary-foreground/85 md:text-xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8"
          >
            <StoreButtons />
          </motion.div>
        </div>

        {/* Right: app login screen in an iPhone 17 Pro frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-fit"
        >
          <div className="absolute -inset-3 -z-10 rounded-[4rem] phone-glow blur-2xl" />
          <div className="relative mx-auto w-[19rem] rounded-[3rem] iphone-silver p-[3px] shadow-2xl md:w-[21rem]">
            <div className="relative overflow-hidden rounded-[2.85rem] iphone-silver p-2">
              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.4rem] bg-black">
                <video
                  ref={(node) => {
                    if (node) node.muted = true;
                  }}
                  className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
                  src="/hero-intro.mp4"
                  poster="/hero-intro-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden
                />
                <img
                  src="/hero-intro-poster.jpg"
                  alt=""
                  className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35"
                />
                <div className="absolute left-1/2 top-2.5 z-20 h-[1.4rem] w-[5.5rem] -translate-x-1/2 rounded-full bg-black" />
                <div className="absolute right-3 top-12 z-20 flex rounded-full bg-white/80 p-0.5 text-[11px] font-semibold text-ink backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`rounded-full px-2.5 py-1 ${lang === "en" ? "bg-primary text-white" : ""}`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("vi")}
                    className={`rounded-full px-2.5 py-1 ${lang === "vi" ? "bg-primary text-white" : ""}`}
                  >
                    VI
                  </button>
                </div>
                <div className="relative z-10 flex h-full flex-col items-start px-4 pb-6 pt-16 text-left">
                  <img src={logo} alt="Lô!" className="h-16 w-auto" />
                  <p className="mt-2 whitespace-nowrap font-sans text-[13px] font-medium leading-none text-white">
                    {t.hero.screenTagline}
                  </p>
                  <div className="mt-auto w-full text-center">
                    <div className="rounded-full bg-primary py-3.5 text-[15px] font-semibold text-white">
                      {t.hero.screenCta}
                    </div>
                    <p className="mt-3 text-[10px] leading-snug text-white">
                      {t.hero.screenLegal}
                      <span className="mt-0.5 block underline underline-offset-2">
                        {t.hero.screenTerms}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* side buttons */}
            <div className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l iphone-silver" />
            <div className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l iphone-silver" />
            <div className="absolute -left-[3px] top-52 h-12 w-[3px] rounded-l iphone-silver" />
            <div className="absolute -right-[3px] top-40 h-16 w-[3px] rounded-r iphone-silver" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
