import React from 'react';
import { ArrowRightIcon, MessageCircleIcon } from 'lucide-react';
import { useSectionNav } from '../../hooks/useSectionNav';
import { siteImages } from '../../data/siteImages';
import { trustIndicators } from '../../data/siteContent';
import { INQUIRY_MESSAGE, waLink } from '../../utils/whatsapp';

export function HeroSection() {
  const go = useSectionNav();

  return (
    <section className="hero-premium">

      {/* BACKGROUND FLOWERS */}
      <div className="petal-container" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className={`falling-petal petal-${i + 1}`}
          />
        ))}
      </div>

      {/* MAIN LILY IMAGE */}
      <div className="hero-lily-background">
        <img
          src={siteImages.hero}
          alt="Rangkaian bunga lily pink Cafalana"
        />
      </div>

      {/* DECORATIVE LIGHT */}
      <div className="hero-glow" aria-hidden="true" />

      {/* CONTENT */}
      <div className="hero-content">

        <p className="hero-eyebrow">
          FLORAL ARTISTRY FOR EVERY MOMENT
        </p>

        <h1>
          Setiap Momen,
          <br />
          Lebih Indah
          <br />
          <em>dengan Bunga.</em>
        </h1>

        <p className="hero-description">
          Temukan rangkaian bunga pilihan yang dirancang untuk
          merayakan cinta, menyampaikan doa, dan mengabadikan
          setiap momen berharga dalam hidupmu.
        </p>

        <div className="hero-buttons">

          <button
            onClick={() => go('/#katalog')}
            className="hero-button-primary"
          >
            Jelajahi Katalog
            <ArrowRightIcon size={17} />
          </button>

          <a
            href={waLink(INQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-button-secondary"
          >
            <MessageCircleIcon size={17} />
            Pesan via WhatsApp
          </a>

        </div>

        <ul className="hero-trust">
          {trustIndicators.map((item) => (
            <li key={item}>
              <span />
              {item}
            </li>
          ))}
        </ul>

      </div>

      {/* BOTTOM WAVES */}
      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path
            d="M0 65 C300 180 550 145 800 90 C1080 25 1250 35 1440 90 L1440 180 L0 180 Z"
            fill="#DCC4E9"
          />
          <path
            d="M0 105 C300 175 580 170 850 120 C1100 75 1270 80 1440 120 L1440 180 L0 180 Z"
            fill="#C9A9DE"
          />
        </svg>
      </div>

    </section>
  );
}