import { ScrollReveal } from './ScrollReveal';

const testimonials = [
  {
    name: 'Amanda L.',
    text: 'The best nail salon I\'ve ever been to! Sarah did an incredible job on my gel extensions. They lasted 3 weeks without a single chip.',
    rating: 5,
    service: 'Gel Extensions',
  },
  {
    name: 'Rachel K.',
    text: 'I love the atmosphere here. So relaxing and the staff is incredibly friendly. My spa pedicure was absolute bliss.',
    rating: 5,
    service: 'Spa Pedicure',
  },
  {
    name: 'Michelle T.',
    text: 'Jessica is a true artist! She recreated a complex nail design I showed her perfectly. I get compliments everywhere I go.',
    rating: 5,
    service: 'Nail Art',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="section-padding bg-rose-50/50">
      <div className="container-custom mx-auto">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="heading-2 text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to
            say about their experience at Luxe Nails.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 150}>
              <div className="card p-6 sm:p-8 h-full flex flex-col">
                <StarRating rating={testimonial.rating} />
                <blockquote className="mt-4 text-gray-600 leading-relaxed flex-1">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-rose-500">{testimonial.service}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
