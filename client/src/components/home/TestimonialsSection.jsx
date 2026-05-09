import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInWhenVisible } from '../shared/Animations';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  { name: 'Priya Sharma', location: 'Kolkata', rating: 5, text: 'Absolutely stunning bridal blouse! The fitting was perfect and the work was exquisite. Chandrima understood exactly what I wanted.', service: 'Bridal Blouse' },
  { name: 'Ananya Das', location: 'Howrah', rating: 5, text: 'Best tailoring experience ever. The video consultation made everything so convenient. My kurti turned out exactly as I imagined!', service: 'Designer Kurti' },
  { name: 'Ritu Banerjee', location: 'Salt Lake', rating: 5, text: 'The pickup and delivery service is a lifesaver! Quality of stitching is top-notch. Have been a repeat customer for 2 years.', service: 'Custom Blouse' },
  { name: 'Meera Ghosh', location: 'Barasat', rating: 5, text: 'Got my wedding lehenga blouse stitched here. The attention to detail and the beautiful embroidery work left me speechless!', service: 'Bridal Collection' },
];

export default function TestimonialsSection() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 lg:py-24 relative z-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">Testimonials</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('testimonials.title')}
            </h2>
          </div>
        </FadeInWhenVisible>

        <div className="relative mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full p-8 sm:p-10 rounded-lg border text-center"
              style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
            >
              <Quote size={32} className="text-gold/30 mx-auto mb-4" />
              <p className="text-base sm:text-lg leading-relaxed mb-6 font-serif italic" style={{ color: 'var(--text-primary)' }}>
                "{testimonials[current].text}"
              </p>
              <div className="flex justify-center gap-1 mb-3">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{testimonials[current].name}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                {testimonials[current].location} • {testimonials[current].service}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 px-2">
            <button onClick={prev} className="h-11 w-11 inline-flex items-center justify-center rounded-full border hover:bg-maroon/10 transition-colors" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2 px-1">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-gold w-6' : 'bg-gold/30'}`} />
              ))}
            </div>
            <button onClick={next} className="h-11 w-11 inline-flex items-center justify-center rounded-full border hover:bg-maroon/10 transition-colors" style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
