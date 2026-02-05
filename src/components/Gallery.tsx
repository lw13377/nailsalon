import Image from 'next/image';
import { ScrollReveal } from './ScrollReveal';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80',
    alt: 'Elegant pink nail art design',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&q=80',
    alt: 'Gel manicure in progress',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600&q=80',
    alt: 'Detailed floral nail art',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80',
    alt: 'Luxury pedicure treatment',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80',
    alt: 'Acrylic nail extensions',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1582904949175-5e0f9f1f3f1f?w=600&q=80',
    alt: 'French tip manicure',
    span: 'col-span-1 row-span-1',
  },
];

export function Gallery() {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
            Our Work
          </span>
          <h2 className="heading-2 text-gray-900 mb-4">
            Nail Art Gallery
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Browse our latest creations and find inspiration for your next visit.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <ScrollReveal
              key={index}
              delay={index * 80}
              animation="scale-in"
              className={image.span}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
