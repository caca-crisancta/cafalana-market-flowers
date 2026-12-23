import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { HeroSection } from '../components/home/HeroSection';
import { AboutSection } from '../components/home/AboutSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { PromoSection } from '../components/home/PromoSection';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { WhySection } from '../components/home/WhySection';
import { CatalogSection } from '../components/home/CatalogSection';
import { InspirationSection } from '../components/home/InspirationSection';
import { HowToOrderSection } from '../components/home/HowToOrderSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { GallerySection } from '../components/home/GallerySection';
import { FaqSection } from '../components/home/FaqSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';

import { scrollToSection } from '../hooks/useSectionNav';

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const t = window.setTimeout(
      () => scrollToSection(location.hash.slice(1)),
      80
    );

    return () => window.clearTimeout(t);
  }, [location.hash]);

  return (
    <main className="cafalana-home-background">

      {/* Background dekorasi dan kelopak bunga */}
      <div className="cafalana-floral-decor" aria-hidden="true">

        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={index}
            className={`cafalana-falling-petal petal-${index + 1}`}
          />
        ))}

      </div>

      {/* Seluruh halaman */}
      <div className="cafalana-home-content">

        <HeroSection />

        <AboutSection />

{/* Kategori, Promo, dan Favorit dalam satu kesatuan desain */}
<div className="categories-featured-wrapper">

  <CategoriesSection />

  <PromoSection />

  <FeaturedSection />

</div>
        <WhySection />

        <CatalogSection />

        <InspirationSection />

        <HowToOrderSection />

        <TestimonialsSection />

        <GallerySection />

        <FaqSection />

        <FinalCtaSection />

      </div>

    </main>
  );
}