import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import Container from '../layout/Container';
import Card from '../ui/Card';

const showcaseCards = [
  { title: 'Bridal Blouse', price: '₹3,000+', image: '/images/bridal-blouse.png' },
  { title: 'Designer Kurti', price: '₹800+', image: '/images/designer-kurti.png' },
  { title: 'Custom Blouse', price: '₹500+', image: '/images/custom-blouse.png' },
];

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-maroon/90 via-maroon/80 to-black">
      <div className="absolute inset-0 opacity-10 pointer-events-none" />
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center py-12 lg:py-20">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-3 mb-6">
              <Star size={16} className="text-gold" />
              <span className="text-xs font-medium text-gold">{t('hero.badge')}</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl mb-6">
              {t('hero.title')}
            </h1>

            <p className="text-lg text-white/70 max-w-2xl mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gold text-black font-semibold shadow-lg hover:scale-[1.02] transition">
                {t('hero.cta_book')} <ArrowRight size={16} />
              </Link>
              <Link to="/gallery" className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 text-white/90">
                <Sparkles size={16} /> {t('hero.cta_gallery')}
              </Link>
            </div>

            <div className="flex gap-10 mt-12">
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

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative">
            <div className="hidden lg:block">
              <Card className="w-[420px] h-[560px] relative ml-auto -translate-x-8 shadow-xl overflow-hidden">
                <img src={showcaseCards[0].image} alt={showcaseCards[0].title} className="w-full h-full object-cover rounded-[22px]" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-lg font-serif font-bold">{showcaseCards[0].title}</p>
                  <p className="text-sm text-white/70">{showcaseCards[0].price}</p>
                </div>
              </Card>

              <div className="absolute -right-20 top-28 transform rotate-[12deg] opacity-60">
                <Card className="w-44 h-56 overflow-hidden">
                  <img src={showcaseCards[1].image} alt="support" className="w-full h-full object-cover rounded-[18px]" />
                </Card>
              </div>

              <div className="absolute -left-12 top-56 transform -rotate-6 opacity-50">
                <Card className="w-36 h-44 overflow-hidden">
                  <img src={showcaseCards[2].image} alt="support2" className="w-full h-full object-cover rounded-[16px]" />
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
