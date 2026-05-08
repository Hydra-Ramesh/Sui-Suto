import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FadeInWhenVisible } from '../shared/Animations';
import { CalendarCheck, VideoIcon, Scissors, Package } from 'lucide-react';

const stepIcons = [CalendarCheck, VideoIcon, Scissors, Package];

export default function ProcessSection() {
  const { t } = useTranslation();
  const steps = ['step1', 'step2', 'step3', 'step4'];

  return (
    <section className="py-20 lg:py-28 relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">Simple Process</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('process.title')}
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              {t('process.subtitle')}
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <FadeInWhenVisible key={step} delay={i * 0.15}>
                <div className="relative text-center group">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[55%] w-full h-[2px] bg-gradient-to-r from-gold/50 to-transparent" />
                  )}
                  {/* Step number */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-maroon to-maroon-light flex items-center justify-center shadow-lg shadow-maroon/20 mb-6 relative"
                  >
                    <Icon size={32} className="text-white" />
                    <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gold text-black text-sm font-bold flex items-center justify-center shadow-md">
                      {i + 1}
                    </span>
                  </motion.div>
                  <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {t(`process.${step}`)}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {t(`process.${step}_desc`)}
                  </p>
                </div>
              </FadeInWhenVisible>
            );
          })}
        </div>
      </div>
    </section>
  );
}
