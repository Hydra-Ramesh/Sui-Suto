import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import Container from '../layout/Container';

const showcase = { title: 'Bridal Blouse', price: '₹3,000+', image: '/images/bridal-blouse.png' };

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-black">
      <img
        src={showcase.image}
        alt={showcase.title}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-maroon-dark/72 to-black/20" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
      <Container className="relative z-10">
        <div className="grid min-h-[92vh] items-center py-28 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="ml-8 pr-4 sm:ml-12 lg:ml-20 xl:ml-24"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <Star size={16} className="text-gold" />
              <span className="text-xs font-semibold text-gold uppercase tracking-[0.16em]">{t('hero.badge')}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl mb-6">
              {t('hero.title')}
            </h1>

            <p className="text-base sm:text-lg text-white/76 max-w-2xl mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="inline-flex min-h-12 items-center justify-center gap-3 px-8 rounded-full bg-gold text-black font-semibold shadow-lg hover:scale-[1.02] transition">
                {t('hero.cta_book')} <ArrowRight size={16} />
              </Link>
              <Link to="/gallery" className="inline-flex min-h-12 items-center justify-center gap-3 px-6 rounded-full border border-white/20 text-white/90 hover:bg-white/10 transition">
                <Sparkles size={16} /> {t('hero.cta_gallery')}
              </Link>
            </div>

            <div className="flex flex-wrap gap-8 sm:gap-10 mt-12">
              <div>
                <p className="text-2xl font-serif text-gold font-bold">500+</p>
                <p className="text-sm text-white/60">{t('hero.stats_clients', { defaultValue: 'Happy Clients' })}</p>
              </div>
              <div>
                <p className="text-2xl font-serif text-gold font-bold">1000+</p>
                <p className="text-sm text-white/60">{t('hero.stats_designs', { defaultValue: 'Designs' })}</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="hidden lg:self-end lg:block">
            <div className="ml-auto max-w-xs border-l border-white/20 pl-6 pb-16 text-white">
              <p className="font-serif text-2xl font-bold">{showcase.title}</p>
              <p className="mt-2 text-sm text-white/70">{showcase.price}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/62">
                Hand-finished bridal pieces with fit-first consultation and doorstep service.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
