"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prokerData } from "../../data/proker";
import "../../styles/proker.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ProgramKerjaSection() {
  const introContainerRef = useRef<HTMLDivElement>(null);
  const stickyWrapperRef = useRef<HTMLDivElement>(null);
  const stretchBlueRef = useRef<HTMLSpanElement>(null);
  const stretchWhiteRef = useRef<HTMLSpanElement>(null);
  const whiteRevealRef = useRef<HTMLDivElement>(null);
  const curtainHeaderRef = useRef<HTMLDivElement>(null);
  const firstMomentRef = useRef<HTMLDivElement>(null);
  const zoomCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const zoomImgsRef = useRef<(HTMLDivElement | null)[]>([]);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);

  const [activeCode, setActiveCode] = useState<string>("DST");
  const [timelineActive, setTimelineActive] = useState<boolean>(false);

  // GSAP Scrubbing Intro Animation
  useEffect(() => {
    const container = introContainerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // 1. Master Scrub Timeline for Intro
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
        },
      });

      // (a) First moment text parallax: lines shifting across screen
      tl.fromTo(
        line1Ref.current,
        { x: "3vw" },
        { x: "-6vw", ease: "none", duration: 0.2 },
        0,
      )
        .fromTo(
          line2Ref.current,
          { x: "-3vw" },
          { x: "6vw", ease: "none", duration: 0.2 },
          0,
        )
        .fromTo(
          line3Ref.current,
          { x: "3vw" },
          { x: "-5vw", ease: "none", duration: 0.2 },
          0,
        );

      // (b) Stretch vertical SOLID BLUE line (starts at 0.06 progress)
      tl.to(
        stretchBlueRef.current,
        {
          height: "100%",
          duration: 0.08,
          ease: "power2.inOut",
        },
        0.06,
      );

      // (c) Stretch horizontal width (starts at 0.12 progress)
      // Expands width from 3px -> 100vw, filling screen with solid blue
      tl.to(
        stretchBlueRef.current,
        {
          width: "100%",
          duration: 0.08,
          ease: "power2.inOut",
        },
        0.12,
      );

      // Hide white first-moment once blue fills the screen
      tl.set(firstMomentRef.current, { autoAlpha: 0 }, 0.2);

      // (d) 4 Zooming Transition Photos: Full 1 layar, muncul saat foto sebelumnya 10% mendekati pinggir
      const photoDuration = 0.11;
      const stepOffset = 0.1;
      const baseStart = 0.2;
      const zoomOffsets = [
        baseStart,
        baseStart + stepOffset,
        baseStart + stepOffset * 2,
        baseStart + stepOffset * 3,
      ];

      zoomOffsets.forEach((startOffset, i) => {
        const card = zoomCardsRef.current[i];
        const img = zoomImgsRef.current[i];
        if (card && img) {
          tl.fromTo(
            card,
            { scale: 0 },
            { scale: 1, duration: photoDuration, ease: "power2.out" },
            startOffset,
          ).fromTo(
            img,
            { scale: 1.35 },
            { scale: 1, duration: photoDuration, ease: "power2.out" },
            startOffset,
          );
        }
      });

      // (e) Solid White Curtain Reveal & Header Animation (Image 4)
      const wipeStart = 0.63;
      const wipeDuration = 0.25;

      // Garis putih solid 3px di tengah jahitan muncul
      tl.fromTo(
        stretchWhiteRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.02, ease: "none" },
        wipeStart,
      );

      // White reveal layer membelah membuka dari tengah ke kiri & kanan
      const clipObj = { progress: 0 };
      tl.fromTo(
        clipObj,
        { progress: 0 },
        {
          progress: 1,
          duration: wipeDuration,
          ease: "power2.inOut",
          onUpdate: () => {
            const p = clipObj.progress;
            const left = 50 * (1 - p);
            const right = 50 + 50 * p;
            if (whiteRevealRef.current) {
              const poly = `polygon(${left}% 0%, ${right}% 0%, ${right}% 100%, ${left}% 100%)`;
              whiteRevealRef.current.style.clipPath = poly;
              whiteRevealRef.current.style.setProperty(
                "-webkit-clip-path",
                poly,
              );
            }
          },
        },
        wipeStart + 0.01,
      );

      // Header "Empat pilar..." naik sedikit secara elegan seiring tirai putih terbuka
      tl.fromTo(
        curtainHeaderRef.current,
        { y: 35, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: wipeDuration,
          ease: "power2.out",
        },
        wipeStart + 0.02,
      );

      // Garis putih seam memudar seiring celah terbuka
      tl.to(
        stretchWhiteRef.current,
        {
          opacity: 0,
          duration: 0.04,
          ease: "none",
        },
        wipeStart + 0.04,
      );

      // Cleanup elemen transisi background di akhir scrub (0.94)
      tl.to(
        [stretchBlueRef.current, ...zoomCardsRef.current.filter(Boolean)],
        {
          autoAlpha: 0,
          duration: 0.02,
        },
        0.94,
      );
    }, introContainerRef);

    return () => ctx.revert();
  }, []);

  // ScrollTrigger for Active Proker in Timeline
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(
      ".proker-timeline-list .kategora-card",
    );

    const ctx = gsap.context(() => {
      // Toggle visibility of sidebar and central code only when user is inside timeline section
      ScrollTrigger.create({
        trigger: ".proker-timeline-section",
        start: "top 60%",
        end: "bottom 30%",
        onEnter: () => setTimelineActive(true),
        onLeave: () => setTimelineActive(false),
        onEnterBack: () => setTimelineActive(true),
        onLeaveBack: () => setTimelineActive(false),
      });

      // Update activeCode dynamically as each card approaches the center of viewport
      cards.forEach((card) => {
        const code = card.dataset.code;
        if (!code) return;

        ScrollTrigger.create({
          trigger: card,
          start: "top center+=15%",
          end: "bottom center-=15%",
          onEnter: () => setActiveCode(code),
          onEnterBack: () => setActiveCode(code),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollToProker = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="services" className="proker-outer-wrapper">
      {/* Target anchor for navigation */}
      <div id="proker" className="sr-only" />

      {/* 1. Intro Stage (Scrub Animation) */}
      <div
        ref={introContainerRef}
        data-component="timeline-intro"
        className="proker-intro-container"
      >
        <div ref={stickyWrapperRef} className="proker-sticky-wrapper">
          {/* First Moment: Editorial Title on Clean White Background */}
          <div ref={firstMomentRef} className="proker-first-moment">
            {/* Subtle background tech pattern */}
            <div className="proker-bg-media">
              <div className="proker-bg-grid-pattern" />
            </div>

            <div className="proker-intro-header">
              <div className="proker-title-lines">
                <div ref={line1Ref} className="proker-line proker-line-1">
                  KARYA &amp; DEDIKASI
                </div>
                <div ref={line2Ref} className="proker-line proker-line-2">
                  PROGRAM KERJA
                </div>
                <div ref={line3Ref} className="proker-line proker-line-3">
                  UNGGULAN
                </div>
              </div>
            </div>
          </div>

          {/* Solid Blue Stretch Line */}
          <span ref={stretchBlueRef} className="proker-stretch-blue" />

          {/* 4 Zooming Transition Photos from Center */}
          <div className="proker-transition-images">
            {prokerData.map((item, index) => (
              <div
                key={item.id}
                ref={(el) => {
                  zoomCardsRef.current[index] = el;
                }}
                className="proker-zoom-card"
                style={{ zIndex: 21 + index }}
              >
                <div
                  ref={(el) => {
                    zoomImgsRef.current[index] = el;
                  }}
                  className="proker-zoom-img-container"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    // The cards are full-bleed, so this means 100vw. A literal
                    // sizes="100vw" makes Next's dev check measure the scale(0)
                    // transform rect and warn falsely.
                    sizes="(max-width: 3840px) 100vw, 3840px"
                    priority={index === 0}
                    className="proker-zoom-img"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Solid White Reveal Layer: Membuka dari tengah menampilkan Headline (Image 4) */}
          <div ref={whiteRevealRef} className="proker-white-reveal-layer">
            <div ref={curtainHeaderRef} className="proker-curtain-intro">
              <span className="proker-curtain-label">
                P R O G R A M &nbsp; K E R J A
              </span>
              <h2 className="proker-curtain-headline">
                Empat pilar dedikasi berkelanjutan dalam mengkaderisasi talenta
                digital dan budaya <em>open source</em>
              </h2>
            </div>
          </div>

          {/* Solid White Line Seam */}
          <span ref={stretchWhiteRef} className="proker-stretch-white" />
        </div>
      </div>

      {/* 2. Proker Timeline Section (DST, OOTS, DU, RP) */}
      <div data-component="timeline" className="proker-timeline-section">
        {/* Sticky Left Sidebar (Menempel di kiri-tengah layar) */}
        <aside
          className={`proker-sticky-sidebar ${timelineActive ? "visible" : ""}`}
        >
          <div className="proker-year-list">
            {prokerData.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollToProker(`proker-${item.id}`)}
                className={`proker-year-btn ${
                  activeCode === item.code ? "active" : ""
                }`}
                aria-label={`Lihat program ${item.name}`}
              >
                <span className="proker-year-bullet">•</span>
                <span className="proker-year-text">{item.code}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Central Pinned Acronym: Locked in screen center, turns white over photo, black over white bg */}
        <div
          className={`proker-central-code ${timelineActive ? "visible" : ""}`}
          aria-hidden="true"
        >
          <span key={activeCode} className="proker-code-text">
            {activeCode}
          </span>
        </div>

        {/* Timeline Body: Centered 3:4 Cards + Sticky Right Info */}
        <div className="proker-timeline-body">
          <div className="proker-timeline-list">
            {prokerData.map((item) => (
              <article
                key={item.id}
                id={`proker-${item.id}`}
                data-code={item.code}
                className="kategora-card"
              >
                {/* Left empty spacer to guarantee center alignment of photo */}
                <div className="kategora-card-spacer" aria-hidden="true" />

                {/* Center Column: 3:4 Portrait Photo Container */}
                <div className="kategora-card-visual">
                  <div className="kategora-img-mask">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 420px, 460px"
                      className="kategora-card-img"
                    />
                  </div>
                </div>

                {/* Right Column: Sticky Editorial Info */}
                <div className="kategora-card-info-wrap">
                  <div className="kategora-card-info">
                    <span className="kategora-card-meta">
                      {item.editorialMeta}
                    </span>
                    <h3 className="kategora-card-title">
                      {item.titlePrefix} <em>{item.titleAccent}</em>
                    </h3>
                    <p className="kategora-card-stat">{item.statSummary}</p>
                    <p className="kategora-card-desc">{item.editorialDesc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
