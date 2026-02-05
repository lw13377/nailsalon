import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1920&q=80"
          alt="Beautiful nail art display"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl">
          <div className="animate-fade-in-down">
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-6">
              Welcome to Luxe Nails Studio
            </span>
          </div>

          <h1 className="heading-1 text-gray-900 mb-6 animate-fade-in-up">
            Where Beauty Meets{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-600">
              Artistry
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed animate-fade-in-up animate-delay-200">
            Indulge in premium nail care by our expert technicians. From classic
            manicures to intricate nail art, we create beauty that speaks volumes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
            <Link href="/booking" className="btn-primary text-base px-8 py-4">
              Book Your Appointment
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
            <Link href="/services" className="btn-secondary text-base px-8 py-4">
              View Services
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 animate-fade-in-up animate-delay-400">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '5k+', label: 'Happy Clients' },
              { value: '50+', label: 'Nail Designs' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-display font-bold text-rose-500">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}
