import React from 'react';
import { useSectionNav } from '../../hooks/useSectionNav';
import { siteImages } from '../../data/siteImages';

function AboutFlower({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g transform="translate(100 100)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-40"
            rx="19"
            ry="38"
            fill="#DDA8D0"
            opacity="0.65"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="19" fill="#A982B9" />
        <circle r="9" fill="#F5DDB5" />
      </g>
    </svg>
  );
}

export function AboutSection() {
  const go = useSectionNav();

  return (
    <section
      id="tentang"
      className="about-floral-section relative isolate scroll-mt-20 overflow-hidden"
      aria-labelledby="about-title"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">

        <AboutFlower className="about-flower about-flower-one" />
        <AboutFlower className="about-flower about-flower-two" />
        <AboutFlower className="about-flower about-flower-three" />

        <span className="about-petal about-petal-one" />
        <span className="about-petal about-petal-two" />
        <span className="about-petal about-petal-three" />
        <span className="about-petal about-petal-four" />
        <span className="about-petal about-petal-five" />
        <span className="about-petal about-petal-six" />

      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-28">

        {/* About Image */}
        <div className="relative mx-auto w-full max-w-lg">

          <div
            className="absolute -bottom-6 -right-6 h-full w-full rounded-[32px] bg-petal/30"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[32px] shadow-xl shadow-plum/10">
            <img
              src={siteImages.about}
              alt="Florist Cafalana sedang merangkai bunga"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -left-5 top-12 rounded-full bg-white/90 px-5 py-3 shadow-lg backdrop-blur-sm">
            <p className="font-deco text-lg text-plum">
              Made with Love
            </p>
          </div>

        </div>

        {/* About Content */}
        <div className="relative">

          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-plum">
            Our Story
          </p>

          <h2
            id="about-title"
            className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl"
          >
            Selamat Datang di Dunia Bunga{' '}
            <em className="font-normal italic text-plum">
              Cafalana.
            </em>
          </h2>

          {/* Quote Decoration */}
          <div className="relative mt-8">

            <AboutFlower className="pointer-events-none absolute -right-5 -top-12 h-36 w-36 opacity-20" />

            <blockquote className="relative z-10 border-l-[3px] border-petal pl-6">
              <p className="font-serif text-2xl italic leading-snug text-plum sm:text-[28px]">
                “Cafalana Market Flowers, tempat surganya bunga kreasi
                yang akan menemani setiap moment kamu”
              </p>
            </blockquote>

          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
            <p>
              Di Cafalana Market Flowers, setiap bunga membawa cerita
              dan setiap rangkaian memiliki cara tersendiri untuk
              menyampaikan perasaan.
            </p>

            <p>
              Mulai dari hari kelulusan, perayaan cinta, ucapan selamat,
              hingga momen penuh doa dan simpati, kami hadir untuk
              membantumu menemukan rangkaian bunga yang sesuai
              dengan setiap cerita.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-6">

            <button
              type="button"
              onClick={() => go('/#katalog')}
              className="inline-flex h-12 items-center rounded-full bg-plum px-7 text-sm font-medium text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:-translate-y-1 hover:bg-plum-dark"
            >
              Kenali Koleksi Kami
            </button>

            <p className="font-deco text-lg text-mauve">
              Setiap Bunga Punya Cerita, Setiap Momen Punya Makna.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}