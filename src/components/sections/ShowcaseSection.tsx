"use client";

import Image, { type StaticImageData } from "next/image";
import showcase3dImg from "../../../public/images/showcase-3d.webp";
import showcasePackagingImg from "../../../public/images/showcase-packaging.webp";
import showcaseWorkspaceImg from "../../../public/images/showcase-workspace.webp";
import type { LightboxItem } from "../../types/lightbox";
import { Icon } from "../ui";

type ShowcaseSectionProps = {
  onOpenLightbox: (item: LightboxItem) => void;
};

interface ShowcaseCardItem {
  id: string;
  index: string;
  label: string;
  image: StaticImageData;
  alt: string;
  caption: string;
  variant: "studio" | "featured" | "dark";
  overlayTitle?: string;
  overlayDesc?: string;
}

const SHOWCASE_ITEMS: ShowcaseCardItem[] = [
  {
    id: "3d-form",
    index: "01",
    label: "3D Form & Dynamics",
    image: showcase3dImg,
    alt: "3D architectural form rendering",
    caption: "3D Form & Dynamics",
    variant: "studio",
  },
  {
    id: "packaging",
    index: "02",
    label: "Packaging Design",
    image: showcasePackagingImg,
    alt: "Tactile packaging design on stone surface",
    caption: "Tactile Packaging Design",
    variant: "featured",
    overlayTitle: "Packaging design",
    overlayDesc: "Tactile aesthetics that elevate product perception.",
  },
  {
    id: "workspace",
    index: "03",
    label: "Creative Workspace",
    image: showcaseWorkspaceImg,
    alt: "Developer working at a dual-monitor workspace",
    caption: "Creative Workspace Culture",
    variant: "dark",
  },
];

export function ShowcaseSection({ onOpenLightbox }: ShowcaseSectionProps) {
  return (
    <section id="design" className="showcase-section">
      <div className="container">
        <div className="showcase-inner">
          <div className="showcase-top-row">
            <div className="showcase-label-desktop">
              <div className="section-label sticky-label">Design</div>
            </div>
            <div className="showcase-top-col">
              <div className="section-label showcase-label-mobile">Design</div>
              <span className="showcase-kicker">
                DESIGN &amp; DEVELOPMENT · SHOWCASE
              </span>
              <h2 className="showcase-heading">
                Modern design and <em>development</em> for{" "}
                <span className="text-muted">real-world solutions</span>
              </h2>
            </div>
          </div>

          <div className="showcase-grid">
            {SHOWCASE_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`showcase-card showcase-card--${item.variant}`}
                aria-label={`Lihat pratinjau ${item.caption}`}
                onClick={() =>
                  onOpenLightbox({
                    src: item.image.src,
                    caption: item.caption,
                  })
                }
              >
                <div className="showcase-card-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1279px) calc((100vw - 9rem) / 3), 460px"
                    placeholder="blur"
                    loading="lazy"
                    className="showcase-card-img"
                  />

                  {item.variant === "featured" ? (
                    <div className="showcase-overlay">
                      <h3 className="showcase-overlay-title">
                        {item.overlayTitle}
                      </h3>
                      <p className="showcase-overlay-desc">
                        {item.overlayDesc}
                      </p>
                      <div className="showcase-plus-btn" aria-hidden="true">
                        <Icon name="add" size={18} />
                      </div>
                    </div>
                  ) : (
                    <div className="showcase-expand-pill" aria-hidden="true">
                      <Icon name="add" size={16} />
                    </div>
                  )}
                </div>

                <div className="showcase-card-footer">
                  <div className="showcase-card-meta">
                    <span className="showcase-card-index">{item.index}</span>
                    <span className="showcase-card-title">{item.label}</span>
                  </div>
                  <Icon
                    name="arrow-right-up"
                    size={15}
                    className="showcase-card-arrow"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
