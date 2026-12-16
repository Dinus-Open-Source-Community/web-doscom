"use client";

import Image from "next/image";
import avatar4Img from "../../../public/images/avatar-4.jpg";
import avatar5Img from "../../../public/images/avatar-5.jpg";
import whyPortraitImg from "../../../public/images/why-portrait.jpg";
import whyThumb1Img from "../../../public/images/why-thumb-1.jpg";
import whyThumb2Img from "../../../public/images/why-thumb-2.jpg";
import { Counter } from "../ui";

export function WhyUsSection() {
  return (
    <section id="why-us" className="container why-us-section">
      <div className="why-us-top-row">
        <div className="why-us-label-desktop">
          <div className="section-label sticky-label">Project Kami</div>
        </div>
        <div className="why-us-top-col">
          <div className="section-label why-us-label-mobile">Project Kami</div>
          <h2 className="why-us-heading">
            We design with purpose, build with{" "}
            <span className="text-muted">passion, and deliver with impact</span>
          </h2>
        </div>
      </div>

      <div className="why-us-content-grid">
        <div className="why-us-portrait-col">
          <div className="why-us-portrait-card">
            <Image
              src={whyPortraitImg}
              alt="artistic profile"
              sizes="(max-width: 767px) 100vw, 50vw"
              placeholder="blur"
            />
          </div>
        </div>
        <div className="why-us-cards-col">
          <article className="why-card">
            <div className="why-card-top">
              <div className="why-card-thumbnail bg-dark">
                <Image src={whyThumb1Img} alt="skincare bottles" sizes="56px" />
              </div>
            </div>
            <div>
              <h4 className="why-card-title">We give brands a visual voice</h4>
              <p className="why-card-desc">
                Translating core values into compelling visual narratives that
                command attention.
              </p>
            </div>
          </article>

          <article className="why-card">
            <div className="why-card-top">
              <div className="why-card-thumbnail bg-light">
                <Image src={whyThumb2Img} alt="red paint splash" sizes="56px" />
              </div>
            </div>
            <div>
              <h4 className="why-card-title">We design with intention</h4>
              <p className="why-card-desc">
                Every pixel placed has a purpose, ensuring form always follows
                function beautifully.
              </p>
            </div>
          </article>

          <div className="why-mini-card why-mini-satisfaction">
            <div className="counter-value">
              <Counter target={95} />%
            </div>
            <div className="why-mini-label">Customer satisfaction rate</div>
          </div>

          <div className="why-mini-card why-mini-avatars">
            <div className="avatar-stack">
              <Image src={avatar4Img} alt="avatar" sizes="40px" />
              <Image src={avatar5Img} alt="avatar" sizes="40px" />
            </div>
            <div className="why-mini-avatars-caption">
              Sustainable creativity, timeless appeal.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
