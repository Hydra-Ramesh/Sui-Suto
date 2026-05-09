import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FadeInWhenVisible } from '../shared/Animations';
import { CalendarCheck, VideoIcon, Scissors, Package } from 'lucide-react';
import Container from '../layout/Container';

const stepIcons = [CalendarCheck, VideoIcon, Scissors, Package];

export default function ProcessSection() {
  const { t } = useTranslation();
  const steps = ['step1', 'step2', 'step3', 'step4'];

  return (
    <section className="py-20 lg:py-24 relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <Container>
        <FadeInWhenVisible>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">Simple Process</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t('process.title')}
            </h2>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('process.subtitle')}
            </p>
          </div>
        </FadeInWhenVisible>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{ width: 'min(100%, 1280px)', marginInline: 'auto' }}
        >
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <FadeInWhenVisible key={step} delay={i * 0.15}>
                <div className="relative h-full rounded-lg border p-6 text-center group" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[55%] w-full h-[2px] bg-gradient-to-r from-gold/50 to-transparent" />
                  )}
                  {/* Step number */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-16 h-16 mx-auto rounded-lg border flex items-center justify-center mb-6 relative transition-all duration-500"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                  >
                    <Icon size={26} className="text-gold opacity-90" />
                    <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gold text-black text-sm font-bold flex items-center justify-center shadow-md">
                      {i + 1}
                    </span>
                  </motion.div>
                  <h3 className="font-serif text-2xl font-medium mb-3 tracking-wide" style={{ color: 'var(--text-primary)' }}>
                    {t(`process.${step}`)}
                  </h3>
                  <p className="text-base leading-relaxed opacity-80" style={{ color: 'var(--text-secondary)' }}>
                    {t(`process.${step}_desc`)}
                  </p>
                </div>
              </FadeInWhenVisible>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
