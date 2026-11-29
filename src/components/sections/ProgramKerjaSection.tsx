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
  const firstMomentRef = useRef<HTMLDivElement>(null);
  const zoomCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const zoomImgsRef = useRef<(HTMLDivElement | null)[]>([]);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);

  const [activeCode, setActiveCode] = useState<string>("DST");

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
          scrub: 1,
        },
      });

      // (a) First moment text parallax: lines shifting across screen
      tl.fromTo(
        line1Ref.current,
        { x: "3vw" },
        { x: "-6vw", ease: "none", duration: 0.3 },
        0,
      )
        .fromTo(
          line2Ref.current,
          { x: "-3vw" },
          { x: "6vw", ease: "none", duration: 0.3 },
          0,
        )
        .fromTo(
          line3Ref.current,
          { x: "3vw" },
          { x: "-5vw", ease: "none", duration: 0.3 },
          0,
        );

      // (b) Stretch vertical BLUE line (starts at 0.08 progress)
      // Stretches height: 0% -> 100% of viewport
      tl.to(
        stretchBlueRef.current,
        {
          height: "100%",
          duration: 0.16,
          ease: "power2.inOut",
        },
        0.08,
      );

      // (c) Stretch horizontal width (starts at 0.24 progress)
      // Expands width from 3px -> 100vw, filling screen with primary blue
      tl.to(
        stretchBlueRef.current,
        {
          width: "100%",
          duration: 0.16,
          ease: "power2.inOut",
        },
        0.24,
      );

      // Hide white first-moment once blue fills the screen
      tl.set(firstMomentRef.current, { autoAlpha: 0 }, 0.4);

      // (d) 4 Zooming Transition Photos bursting sequentially from center
      // Staggered: 0.40, 0.48, 0.56, 0.64
      const zoomOffsets = [0.4, 0.48, 0.56, 0.64];
      zoomOffsets.forEach((startOffset, i) => {
        const card = zoomCardsRef.current[i];
        const img = zoomImgsRef.current[i];
        if (card && img) {
          tl.fromTo(
            card,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.12, ease: "power2.out" },
            startOffset,
          ).fromTo(
            img,
            { scale: 1.4 },
            { scale: 1, duration: 0.12, ease: "power2.out" },
            startOffset,
          );
        }
      });

      // (e) White Line & Wipe Reveal ("mengulang konsep tadi, muncul garis putih full atas bawah ngebuka ke kiri kanan")
      // White vertical line appears at 0.76 (after 4th photo reaches full)
      tl.fromTo(
        stretchWhiteRef.current,
        { width: "4px", opacity: 0 },
        { width: "4px", opacity: 1, duration: 0.04, ease: "none" },
        0.76,
      );

      // White line widens horizontally to 100% width, wiping the screen into pure white
      tl.to(
        stretchWhiteRef.current,
        {
          width: "100%",
          duration: 0.16,
          ease: "power2.inOut",
        },
        0.8,
      );

      // Cleanup remaining elements at the very end
      tl.to(
        [stretchBlueRef.current, ...zoomCardsRef.current.filter(Boolean)],
        {
          autoAlpha: 0,
          duration: 0.04,
        },
        0.96,
      );
    }, introContainerRef);

    return () => ctx.revert();
  }, []);

  // ScrollTrigger for Active Proker in Timeline
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".proker-card");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        const code = card.dataset.code;
        if (!code) return;

        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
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

      {/* 1. Intro Stage (600vh Scrub Animation) */}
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
              <div className="proker-badge-top">
                PROGRAM KERJA STRATEGIS &bull; DOSCOM
              </div>

              <div className="proker-title-lines">
                <div ref={line1Ref} className="proker-line proker-line-1">
                  KARYA &amp; DEDIKASI
                </div>
                <div ref={line2Ref} className="proker-line proker-line-2">
                  PROGRAM KERJA
                </div>
                <div ref={line3Ref} className="proker-line proker-line-3">
                  <span>UNGGULAN</span>
                  <span className="proker-line-pill">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      role="img"
                      aria-label="Star icon"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    2026 / 2027
                  </span>
                </div>
              </div>

              <p className="proker-intro-sub">
                Empat pilar program kerja strategis Dinus Open Source Community
                dalam mengedukasi, mengkaderisasi talenta digital, dan
                menyebarkan budaya open source.
              </p>
            </div>

            <div className="proker-scroll-hint">
              <span>Scroll untuk Jelajahi</span>
              <div className="proker-scroll-line" />
            </div>
          </div>

          {/* Center Stretch Blue Line (Stretches vertical then horizontal to fill screen) */}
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
                    sizes="100vw"
                    className="proker-zoom-img"
                  />
                </div>
                <div className="proker-zoom-overlay">
                  <div className="proker-zoom-meta">
                    <span className="proker-zoom-tag">{item.category}</span>
                    <h3 className="proker-zoom-title">
                      {item.code} &mdash; {item.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center White Line Wipe (Stretches horizontal to fill screen with white) */}
          <span ref={stretchWhiteRef} className="proker-stretch-white" />
        </div>
      </div>

      {/* 2. Proker Timeline Section (DST, OOTS, DU, RP) */}
      <div data-component="timeline" className="proker-timeline-section">
        {/* Floating Sticky Indicator */}
        <div className="proker-sticky-display">
          <div className="proker-sticky-ghost-code">{activeCode}</div>

          <div className="proker-quick-nav">
            {prokerData.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollToProker(`proker-${item.id}`)}
                className={`proker-nav-btn ${
                  activeCode === item.code ? "active" : ""
                }`}
                aria-label={`Jump to ${item.name}`}
              >
                <span>{item.code}</span>
              </button>
            ))}
          </div>
        </div>

        {/* List of Proker Cards */}
        <div className="proker-timeline-list">
          {prokerData.map((item, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={item.id}
                id={`proker-${item.id}`}
                data-code={item.code}
                className={`proker-card ${isEven ? "proker-card-reverse" : ""}`}
              >
                {/* Content Column */}
                <div className="proker-card-content">
                  <div className="proker-card-meta">
                    <span className="proker-card-num">
                      PROKER #{item.number}
                    </span>
                    <span className="proker-card-cat">{item.category}</span>
                  </div>

                  <h3 className="proker-card-name">{item.name}</h3>
                  <p className="proker-card-tagline">{item.tagline}</p>
                  <p className="proker-card-desc">{item.description}</p>

                  {/* Stats Grid */}
                  <div className="proker-stats-grid">
                    {item.stats.map((st) => (
                      <div key={st.label} className="proker-stat-item">
                        <span className="proker-stat-value">{st.value}</span>
                        <span className="proker-stat-label">{st.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlights Checklist */}
                  <div className="proker-highlights-list">
                    {item.highlights.map((hl) => (
                      <span key={hl} className="proker-highlight-pill">
                        <span className="proker-highlight-dot" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Media Column */}
                <div className="proker-card-media">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={800}
                    height={600}
                    className="proker-card-img"
                  />
                  <span className="proker-media-badge">{item.schedule}</span>
                  <div className="proker-media-bottom">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      role="img"
                      aria-label="Location pin"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{item.location}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
