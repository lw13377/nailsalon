'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ScrollReveal } from '@/components/ScrollReveal';
import { CATEGORY_LABELS, type Service } from '@/lib/types';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchServices() {
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('category')
        .order('price');
      setServices(data || []);
      setLoading(false);
    }
    fetchServices();
  }, []);

  const categories = ['all', ...Object.keys(CATEGORY_LABELS)] as const;

  const filteredServices =
    activeCategory === 'all'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-rose-50 to-white !pb-8">
        <div className="container-custom mx-auto text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
              Our Services
            </span>
            <h1 className="heading-1 text-gray-900 mb-4">
              Nail Services & Pricing
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Choose from our range of premium nail care services. All services
              include sanitization and use of high-quality products.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category filter */}
      <section className="px-4 sm:px-6 lg:px-8 pb-6">
        <div className="container-custom mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All Services' : CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding !pt-6">
        <div className="container-custom mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card p-0 overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-100 rounded w-full" />
                    <div className="h-4 bg-gray-100 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No services found. Please check back later.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, index) => (
                <ScrollReveal key={service.id} delay={index * 80}>
                  <div className="card group overflow-hidden h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={service.image_url || 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600'}
                        alt={service.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 rounded-full bg-white/90 text-xs font-medium text-gray-600 backdrop-blur-sm">
                          {CATEGORY_LABELS[service.category]}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="heading-3 text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed flex-1">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div>
                          <span className="text-2xl font-bold text-rose-500">
                            ${service.price}
                          </span>
                          <span className="text-sm text-gray-400 ml-1">
                            / {service.duration_minutes} min
                          </span>
                        </div>
                        <Link
                          href={`/booking?service=${service.id}`}
                          className="px-4 py-2 rounded-full bg-rose-50 text-rose-600 text-sm font-medium hover:bg-rose-100 transition-colors"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
