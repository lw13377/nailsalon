import Image from 'next/image';
import Link from 'next/link';
import { ScrollReveal } from './ScrollReveal';

const services = [
  {
    title: 'Manicures',
    description: 'Classic and luxury manicures with premium polishes and expert nail shaping.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80',
    price: 'From $35',
  },
  {
    title: 'Pedicures',
    description: 'Relaxing spa pedicures with aromatherapy soak, scrubs, and massage.',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80',
    price: 'From $45',
  },
  {
    title: 'Gel Nails',
    description: 'Long-lasting gel polish that stays chip-free and glossy for weeks.',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&q=80',
    price: 'From $50',
  },
  {
    title: 'Nail Art',
    description: 'Custom hand-painted designs from minimalist to elaborate artistry.',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600&q=80',
    price: 'From $10/nail',
  },
  {
    title: 'Acrylic Extensions',
    description: 'Beautiful nail extensions in your choice of shape, length, and style.',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80',
    price: 'From $50',
  },
  {
    title: 'Combo Packages',
    description: 'Mani-pedi combos and special packages for the complete nail experience.',
    image: 'https://images.unsplash.com/photo-1582904949175-5e0f9f1f3f1f?w=600&q=80',
    price: 'From $70',
  },
];

export function ServicesPreview() {
  return (
    <section className="section-padding bg-gray-50/50">
      <div className="container-custom mx-auto">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="heading-2 text-gray-900 mb-4">
            Nail Care Perfected
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            From classic elegance to bold creativity, we offer a full range of
            nail services tailored to your style.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100}>
              <div className="card group overflow-hidden">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/90 text-rose-600 text-sm font-semibold backdrop-blur-sm">
                    {service.price}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="heading-3 text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-10">
          <Link href="/services" className="btn-primary">
            View All Services
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
