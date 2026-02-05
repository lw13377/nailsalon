'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ScrollReveal } from '@/components/ScrollReveal';
import { CTASection } from '@/components/CTASection';
import type { Technician } from '@/lib/types';

export default function AboutPage() {
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchTechnicians() {
      const { data } = await supabase
        .from('technicians')
        .select('*')
        .eq('is_active', true);
      setTechnicians(data || []);
    }
    fetchTechnicians();
  }, []);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-rose-50 to-white">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal animation="slide-in-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
                Our Story
              </span>
              <h1 className="heading-1 text-gray-900 mb-6">
                About Luxe Nails Studio
              </h1>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2014, Luxe Nails Studio was born from a passion for
                  nail artistry and a commitment to providing exceptional beauty
                  services. What started as a small studio has grown into one of
                  the city&apos;s most beloved nail salons.
                </p>
                <p>
                  Our philosophy is simple: every client deserves to feel pampered,
                  valued, and beautiful. We combine premium products with expert
                  techniques to deliver results that exceed expectations.
                </p>
                <p>
                  We pride ourselves on maintaining the highest standards of
                  hygiene and using only top-quality, cruelty-free products. Your
                  health and safety are our top priority.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-in-right">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
                    alt="Luxe Nails Studio interior"
                    width={600}
                    height={400}
                    className="object-cover w-full h-[400px]"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-6">
                  <div className="text-3xl font-display font-bold text-rose-500">10+</div>
                  <div className="text-sm text-gray-500">Years of Excellence</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <ScrollReveal className="text-center mb-12">
            <h2 className="heading-2 text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We&apos;re committed to providing the best nail care experience in every
              visit.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                ),
                title: 'Premium Products',
                description: 'We use only top-quality, salon-grade products from trusted brands.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                ),
                title: 'Expert Technicians',
                description: 'Our certified professionals have years of experience and ongoing training.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                ),
                title: 'Hygiene First',
                description: 'Hospital-grade sterilization and single-use tools for your safety.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                ),
                title: 'Client Love',
                description: 'Your comfort and satisfaction are at the heart of everything we do.',
              },
            ].map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 100}>
                <div className="card p-6 text-center h-full">
                  <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
                    {value.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-500">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-gray-50/50">
        <div className="container-custom mx-auto">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
              Our Team
            </span>
            <h2 className="heading-2 text-gray-900 mb-4">Meet Our Artists</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our talented team of nail technicians brings years of experience and
              a passion for perfection.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicians.map((tech, index) => (
              <ScrollReveal key={tech.id} delay={index * 100}>
                <div className="card overflow-hidden group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={tech.image_url || 'https://images.unsplash.com/photo-1594744803329-e58b31239f85?w=400'}
                      alt={tech.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-semibold text-gray-900 text-lg">{tech.name}</h3>
                    <p className="text-sm text-rose-500 font-medium mb-2">{tech.specialty}</p>
                    <p className="text-sm text-gray-500">{tech.bio}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
