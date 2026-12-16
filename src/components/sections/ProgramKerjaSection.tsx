"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { prokerData } from "../../data/proker";
import "../../styles/proker.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ProgramKerjaSectionProps = {
  onHideNavChange?: (hidden: boolean) => void;
};

export function ProgramKerjaSection({
  onHideNavChange,
}: ProgramKerjaSectionProps) {
  const onHideNavChangeRef = useRef(onHideNavChange);
  useEffect(() => {
    onHideNavChangeRef.current = onHideNavChange;
  }, [onHideNavChange]);

  const introContainerRef = useRef<HTMLDivElement>(null);
  const timelineSectionRef = useRef<HTMLDivElement>(null);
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

  const centralCodeRef = useRef<HTMLDivElement>(null);
  const blackLayerRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const imgMasksRef = useRef<NodeListOf<HTMLElement> | null>(null);
  const activeCodeRef = useRef<string>("DST");
  const displayedCodeRef = useRef<string>("DST");
  const timelineActiveRef = useRef<boolean>(false);
  const codeVisibleRef = useRef<boolean>(false);
  const codeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const pendingEnterDirRef = useRef<number | null>(null);

  const [activeCode, setActiveCode] = useState<string>("DST");
  const [displayedCode, setDisplayedCode] = useState<string>("DST");
  const [timelineActive, setTimelineActive] = useState<boolean>(false);
  const [codeVisible, setCodeVisible] = useState<boolean>(false);

  const getCodeChars = useCallback(() => {
    const container = centralCodeRef.current;
    if (!container) return null;
    const blackChars = container.querySelectorAll<HTMLElement>(
      ".proker-code-layer--black .proker-code-char",
    );
    const bgChars = container.querySelectorAll<HTMLElement>(
      ".proker-code-layer--bg .proker-code-char",
    );
    if (blackChars.length === 0 || bgChars.length === 0) return null;
    return { blackChars, bgChars };
  }, []);

  const syncBgClip = useCallback(() => {
    const blackLayerEl = blackLayerRef.current;
    const bgLayerEl = bgLayerRef.current;
    const imgMasks = imgMasksRef.current;
    if (!blackLayerEl || !bgLayerEl || !imgMasks?.length) return;

    const codeRect = bgLayerEl.getBoundingClientRect();
    if (codeRect.width === 0 || codeRect.height === 0) return;

    let bestRect: DOMRect | null = null;
    let bestArea = 0;

    imgMasks.forEach((mask) => {
      const r = mask.getBoundingClientRect();
      const ox =
        Math.min(r.right, codeRect.right) - Math.max(r.left, codeRect.left);
      const oy =
        Math.min(r.bottom, codeRect.bottom) - Math.max(r.top, codeRect.top);
      if (ox > 0 && oy > 0) {
        const area = ox * oy;
        if (area > bestArea) {
          bestArea = area;
          bestRect = r;
        }
      }
    });

    if (!bestRect) {
      blackLayerEl.style.clipPath = "none";
      bgLayerEl.style.clipPath = "inset(100% 0 0 0)";
      return;
    }

    const rect: DOMRect = bestRect;
    const l = Math.max(0, rect.left - codeRect.left);
    const t = Math.max(0, rect.top - codeRect.top);
    const r = Math.min(codeRect.width, rect.right - codeRect.left);
    const b = Math.min(codeRect.height, rect.bottom - codeRect.top);

    bgLayerEl.style.clipPath = `polygon(${l}px ${t}px, ${r}px ${t}px, ${r}px ${b}px, ${l}px ${b}px)`;
    blackLayerEl.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${l}px ${t}px, ${l}px ${b}px, ${r}px ${b}px, ${r}px ${t}px, ${l}px ${t}px)`;
  }, []);

  const animateEnter = useCallback(
    (dir: number) => {
      const pair = getCodeChars();
      if (!pair) return;

      codeTimelineRef.current?.kill();
      gsap.killTweensOf([pair.blackChars, pair.bgChars]);

      const fromVars = { yPercent: dir > 0 ? 135 : -135, opacity: 0 };
      const toVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.22,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "transform",
      };

      const tl = gsap.timeline();
      tl.fromTo(pair.blackChars, fromVars, toVars, 0).fromTo(
        pair.bgChars,
        fromVars,
        toVars,
        0,
      );
      codeTimelineRef.current = tl;
    },
    [getCodeChars],
  );

  const animateExit = useCallback(
    (dir: number, onComplete: () => void) => {
      const pair = getCodeChars();
      codeTimelineRef.current?.kill();

      if (!pair) {
        onComplete();
        return;
      }

      gsap.killTweensOf([pair.blackChars, pair.bgChars]);
      const outVars = {
        yPercent: dir > 0 ? -135 : 135,
        opacity: 0,
        duration: 0.16,
        stagger: 0.045,
        ease: "power2.in",
      };

      const tl = gsap.timeline({ onComplete });
      tl.to(pair.blackChars, outVars, 0).to(pair.bgChars, outVars, 0);
      codeTimelineRef.current = tl;
    },
    [getCodeChars],
  );

  const switchCode = useCallback(
    (nextCode: string, dir: number) => {
      if (activeCodeRef.current === nextCode) return;
      activeCodeRef.current = nextCode;
      setActiveCode(nextCode);

      animateExit(dir, () => {
        const target = activeCodeRef.current;
        if (displayedCodeRef.current === target) {
          pendingEnterDirRef.current = null;
          animateEnter(dir);
        } else {
          pendingEnterDirRef.current = dir;
          displayedCodeRef.current = target;
          setDisplayedCode(target);
        }
      });
    },
    [animateEnter, animateExit],
  );

  useLayoutEffect(() => {
    displayedCodeRef.current = displayedCode;
    syncBgClip();
    const dir = pendingEnterDirRef.current;
    if (dir === null) return;
    pendingEnterDirRef.current = null;
    animateEnter(dir);
  }, [displayedCode, animateEnter, syncBgClip]);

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
          scrub: 1.2,
        },
      });

      // (a) First moment text parallax: heavy weighted horizontal drift across intro
      tl.fromTo(
        line1Ref.current,
        { x: "4vw" },
        { x: "-12vw", ease: "power1.inOut", duration: 0.44 },
        0,
      )
        .fromTo(
          line2Ref.current,
          { x: "-4vw" },
          { x: "12vw", ease: "power2.inOut", duration: 0.44 },
          0,
        )
        .fromTo(
          line3Ref.current,
          { x: "5vw" },
          { x: "-10vw", ease: "power1.inOut", duration: 0.44 },
          0,
        );

      // (b) Stretch vertical SOLID BLUE line (deliberate vertical pierce)
      tl.to(
        stretchBlueRef.current,
        {
          height: "100%",
          duration: 0.17,
          ease: "power2.inOut",
        },
        0.07,
      );

      // (c) Stretch horizontal width (heavy resistive expansion from 3px -> 100vw)
      tl.to(
        stretchBlueRef.current,
        {
          width: "100%",
          duration: 0.23,
          ease: "power3.inOut",
        },
        0.21,
      );

      // Hide white first-moment once blue fills the screen
      tl.set(firstMomentRef.current, { autoAlpha: 0 }, 0.44);

      // (d) 4 Zooming Transition Photos: saling menyambung (overlapping cascade dari tengah)
      const photoDuration = 0.22;
      const stepOffset = 0.075;
      const baseStart = 0.36;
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

      // (e) Solid White Curtain Reveal & Header Animation (mulai membuka sebelum foto terakhir selesai)
      const wipeStart = 0.72;
      const wipeDuration = 0.22;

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

      // Cleanup elemen transisi background di akhir scrub (0.97)
      tl.to(
        [stretchBlueRef.current, ...zoomCardsRef.current.filter(Boolean)],
        {
          autoAlpha: 0,
          duration: 0.02,
        },
        0.97,
      );
    }, introContainerRef);

    return () => ctx.revert();
  }, []);

  // ScrollTrigger for Active Proker in Timeline
  useEffect(() => {
    const imgMasks = timelineSectionRef.current?.querySelectorAll<HTMLElement>(
      ".proker-timeline-list .kategora-img-mask",
    );
    imgMasksRef.current = imgMasks ?? null;

    const getCodeHalfHeight = () => {
      const codeEl = centralCodeRef.current;
      return codeEl ? codeEl.getBoundingClientRect().height * 0.36 : 75;
    };

    const getTouchTopTrigger = () => {
      const triggerY = Math.round(window.innerHeight / 2 + getCodeHalfHeight());
      return `top ${triggerY}px`;
    };

    const getTouchBottomTrigger = () => {
      const triggerY = Math.round(window.innerHeight / 2 - getCodeHalfHeight());
      return `bottom ${triggerY}px`;
    };

    const getTimelineEndTrigger = () => {
      const triggerY = Math.round(window.innerHeight / 2 + getCodeHalfHeight());
      return `bottom ${triggerY}px`;
    };

    const ctx = gsap.context(() => {
      const introEl = introContainerRef.current;
      const timelineEl = timelineSectionRef.current;
      if (introEl && timelineEl) {
        // Hide navbar when entering "Karya & Dedikasi" intro,
        // then reveal it again together with "DST" in .proker-timeline-section
        const navHideTrigger = ScrollTrigger.create({
          trigger: introEl,
          start: "top 35%",
          endTrigger: timelineEl,
          end: "top 60%",
          onEnter: () => onHideNavChangeRef.current?.(true),
          onLeave: () => onHideNavChangeRef.current?.(false),
          onEnterBack: () => onHideNavChangeRef.current?.(true),
          onLeaveBack: () => onHideNavChangeRef.current?.(false),
        });
        onHideNavChangeRef.current?.(navHideTrigger.isActive);
      }

      // Toggle visibility of sidebar and central code only when user is inside timeline section
      ScrollTrigger.create({
        trigger: timelineEl ?? ".proker-timeline-section",
        start: "top 60%",
        end: getTimelineEndTrigger,
        onUpdate: () => {
          if (codeVisibleRef.current) syncBgClip();
        },
        onRefresh: () => {
          if (codeVisibleRef.current) syncBgClip();
        },
        onEnter: () => {
          timelineActiveRef.current = true;
          codeVisibleRef.current = true;
          setTimelineActive(true);
          setCodeVisible(true);
          activeCodeRef.current = "DST";
          setActiveCode("DST");
          if (displayedCodeRef.current !== "DST") {
            pendingEnterDirRef.current = 1;
            displayedCodeRef.current = "DST";
            setDisplayedCode("DST");
          } else {
            syncBgClip();
            animateEnter(1);
          }
        },
        onLeave: () => {
          timelineActiveRef.current = false;
          setTimelineActive(false);
          animateExit(1, () => {
            if (!timelineActiveRef.current) {
              codeVisibleRef.current = false;
              setCodeVisible(false);
            }
          });
        },
        onEnterBack: () => {
          const lastCode = prokerData[prokerData.length - 1]?.code ?? "RP";
          timelineActiveRef.current = true;
          codeVisibleRef.current = true;
          setTimelineActive(true);
          setCodeVisible(true);
          activeCodeRef.current = lastCode;
          setActiveCode(lastCode);
          if (displayedCodeRef.current !== lastCode) {
            pendingEnterDirRef.current = -1;
            displayedCodeRef.current = lastCode;
            setDisplayedCode(lastCode);
          } else {
            syncBgClip();
            animateEnter(-1);
          }
        },
        onLeaveBack: () => {
          timelineActiveRef.current = false;
          setTimelineActive(false);
          animateExit(-1, () => {
            if (timelineActiveRef.current) return;
            codeVisibleRef.current = false;
            setCodeVisible(false);
            pendingEnterDirRef.current = null;
            activeCodeRef.current = "DST";
            displayedCodeRef.current = "DST";
            setActiveCode("DST");
            setDisplayedCode("DST");
            const pair = getCodeChars();
            if (pair) {
              gsap.set([pair.blackChars, pair.bgChars], {
                clearProps: "transform,opacity",
              });
            }
          });
        },
      });

      // Down: switch when central text bottom edge touches top of photo
      // Up: switch back when previous photo bottom (and its sticky description) touches top of central text
      imgMasks?.forEach((imgMask) => {
        const code = imgMask.closest<HTMLElement>("[data-code]")?.dataset.code;
        if (!code) return;

        ScrollTrigger.create({
          trigger: imgMask,
          start: getTouchTopTrigger,
          end: getTouchBottomTrigger,
          onEnter: () => switchCode(code, 1),
          onEnterBack: () => switchCode(code, -1),
        });
      });
    });

    return () => {
      imgMasksRef.current = null;
      codeTimelineRef.current?.kill();
      ctx.revert();
      onHideNavChangeRef.current?.(false);
    };
  }, [animateEnter, animateExit, getCodeChars, switchCode, syncBgClip]);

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
      <div
        ref={timelineSectionRef}
        data-component="timeline"
        className="proker-timeline-section"
      >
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

        {/* Central Pinned Acronym: Solid black over bg, solid bg color clipped over photo */}
        <div
          ref={centralCodeRef}
          className={`proker-central-code ${codeVisible ? "visible" : ""}`}
          aria-hidden="true"
        >
          <div
            ref={blackLayerRef}
            className="proker-code-layer proker-code-layer--black"
          >
            <span className="proker-code-text">
              {displayedCode.split("").map((char, index) => (
                <span
                  key={`black-${displayedCode}-${index}-${char}`}
                  className="proker-code-char-mask"
                >
                  <span className="proker-code-char">{char}</span>
                </span>
              ))}
            </span>
          </div>
          <div
            ref={bgLayerRef}
            className="proker-code-layer proker-code-layer--bg"
          >
            <span className="proker-code-text">
              {displayedCode.split("").map((char, index) => (
                <span
                  key={`bg-${displayedCode}-${index}-${char}`}
                  className="proker-code-char-mask"
                >
                  <span className="proker-code-char">{char}</span>
                </span>
              ))}
            </span>
          </div>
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
