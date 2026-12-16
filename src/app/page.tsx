"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import "../styles/landing.css";
import { MobileDrawer, SiteFooter, StickyNav } from "../components/layout";
import {
  AboutSection,
  HeroSection,
  PengurusSection,
  PortfolioSection,
  ProgramKerjaSection,
  ShowcaseSection,
  WhyUsSection,
} from "../components/sections";
import type { LightboxItem } from "../types/lightbox";

const LightboxModal = dynamic(
  () =>
    import("../components/modals/LightboxModal").then(
      (mod) => mod.LightboxModal,
    ),
  { ssr: false },
);

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [navFloating, setNavFloating] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    const onScroll = ({ scroll }: { scroll: number }) => {
      setNavFloating(scroll > 32);
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);
    onScroll({ scroll: window.scrollY });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]',
      );
      const href = anchor?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      lenis.start();
      lenis.scrollTo(target as HTMLElement, { offset: -20, duration: 1.2 });
    };
    document.addEventListener("click", onAnchorClick);

    const onLenisStop = () => lenis.stop();
    const onLenisStart = () => lenis.start();
    window.addEventListener("lenis:stop", onLenisStop);
    window.addEventListener("lenis:start", onLenisStart);

    return () => {
      gsap.ticker.remove(onTick);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("lenis:stop", onLenisStop);
      window.removeEventListener("lenis:start", onLenisStart);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const overlayOpen = lightbox !== null;

    body.classList.toggle("menu-open", mobileOpen);
    html.classList.toggle("menu-open", mobileOpen);
    body.classList.toggle("modal-open", overlayOpen);
    html.classList.toggle("modal-open", overlayOpen);

    const lenis = lenisRef.current;
    if (lenis) {
      if (mobileOpen || overlayOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }

    return () => {
      body.classList.remove("menu-open", "modal-open");
      html.classList.remove("menu-open", "modal-open");
    };
  }, [mobileOpen, lightbox]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <StickyNav
        isFloating={navFloating}
        isHidden={navHidden}
        onOpenMenu={() => setMobileOpen(true)}
      />
      <MobileDrawer onClose={() => setMobileOpen(false)} />
      <HeroSection />
      <AboutSection />
      <PortfolioSection
        onScrollTo={scrollToSection}
        onOpenLightbox={setLightbox}
      />
      <ProgramKerjaSection onHideNavChange={setNavHidden} />
      <ShowcaseSection onOpenLightbox={setLightbox} />
      <WhyUsSection />
      <PengurusSection />
      <SiteFooter />
      {lightbox ? (
        <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
      ) : null}
    </>
  );
}
