import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Collage } from "@/components/landing/Collage";
import { Features } from "@/components/landing/Features";
import { Categories } from "@/components/landing/Categories";
import { Vibes } from "@/components/landing/Vibes";
import { Cities } from "@/components/landing/Cities";
import { LoBook, FinalCta } from "@/components/landing/LoBook";
import { Team } from "@/components/landing/Team";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Collage />
        <Features />
        <Categories />
        <Vibes />
        <Cities />
        <LoBook />
        <Team />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
