import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { inspirationStories } from '../../data/siteContent';
import { getCategory } from '../../utils/catalog';

export function InspirationSection() {
  return (
    <section id="inspirasi" className="scroll-mt-20 bg-mist" aria-labelledby="inspiration-title">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 id="inspiration-title" className="font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl">
            Untuk Cerita yang Ingin Kamu Sampaikan
          </h2>
          <div className="space-y-3 text-base leading-relaxed text-muted">
            <p>
              Di Cafalana Market Flowers, kami percaya bahwa bunga memiliki cara istimewa untuk menyampaikan perasaan. Dari ungkapan cinta hingga ucapan selamat, dari momen wisuda hingga ungkapan simpati, setiap rangkaian hadir untuk membantu kamu menyampaikan hal-hal yang terkadang sulit diungkapkan dengan kata-kata.
            </p>
            <p className="font-serif text-xl italic text-plum">Temukan rangkaian yang paling sesuai dengan ceritamu, dan biarkan bunga menyampaikan sisanya.</p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {inspirationStories.map((story, i) => {
            const cat = getCategory(story.category);
            const tall = i === 0 || i === 3;
            return (
              <article key={story.title} className="group grid overflow-hidden rounded-[28px] bg-white sm:grid-cols-2">
                <div className={`overflow-hidden bg-softgray ${tall ? 'aspect-[4/3] sm:aspect-auto' : 'aspect-[4/3] sm:order-2 sm:aspect-auto'}`}>
                  <img src={i % 2 === 0 ? cat?.image : cat?.secondaryImage} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <p className="font-deco text-lg text-petal">{story.label}</p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-charcoal">{story.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{story.text}</p>
                  <Link
                    to={`/katalog?kategori=${story.category}`}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-plum transition-[gap] duration-150 hover:gap-3">
                    
                    {story.cta} <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>);

          })}
        </div>
      </div>
    </section>);

}