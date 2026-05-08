import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { FloatingOrb } from '../shared/Animations';

export default function CTASection() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden z-20 mb-24">
      <div className="absolute inset-0 gradient-premium" />
      <FloatingOrb color="rgba(212,175,55,0.1)" size={300} top="10%" left="10%" />
      <FloatingOrb color="rgba(128,0,32,0.08)" size={250} bottom="10%" right="10%" delay={3} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <Sparkles size={32} className="text-gold mx-auto mb-4" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-base text-white/60 max-w-xl mx-auto mb-8">
            {t('cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-gold to-gold-light text-black rounded-full font-semibold text-sm shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:scale-105 transition-all duration-300">
              {t('cta.button')}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 border border-white/20 text-white rounded-full font-semibold text-sm hover:bg-white/10 transition-all duration-300">
              <MessageCircle size={16} />
              {t('cta.ai_button')}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
