import { Reveal } from '../hooks/useReveal';
import { galleryImages } from '../data/content';

export default function Gallery() {
  return (
    <section id="gallery" className="bg-ivory-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The Studio</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-espresso-800 sm:text-5xl">
            Moments from <span className="italic text-champagne-500">the atelier</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 80}
              className={i === 0 || i === 5 ? 'row-span-2' : ''}
            >
              <figure className="group relative h-full overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i === 0 || i === 5 ? 'h-full min-h-[240px]' : 'aspect-square'
                  }`}
                />
                <figcaption className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-espresso-900/50 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-xs font-light tracking-wide text-ivory-50">{img.alt}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
