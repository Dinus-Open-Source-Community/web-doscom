"use client";

import Image from "next/image";
import heroImg from "../../../public/hero.jpg";
import { Icon } from "../ui";

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg">
        <Image
          src={heroImg}
          alt="DOSCOM Community"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
        />
      </div>

      <div className="hero-overlay-dark" />
      <div className="hero-overlay-gradient" />

      <div className="hero-content">
        <div className="hero-title-col">
          <h1 className="hero-title">
            <span>Dinus Open</span>
            <span className="text-gradient">Source Community</span>
          </h1>
        </div>
        <div className="hero-desc-col">
          <a href="#about" className="btn btn-outline-white">
            <span>Jelajahi</span>
            <Icon name="arrow-down" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
