import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, Tilt3DCard } from '../shared/Animations';
import { Scissors, Shirt, Heart, Wrench, ArrowRight } from 'lucide-react';
import Container from '../layout/Container';

const pricingData = [
  { key: 'blouse', icon: Scissors, range: 'blouse_range', popular: false },
  { key: 'kurti', icon: Shirt, range: 'kurti_range', popular: false },
  { key: 'bridal', icon: Heart, range: 'bridal_range', popular: true },
  { key: 'alteration', icon: Wrench, range: 'alteration_range', popular: false },
];

export default function PricingSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-24 relative z-20">
      <Container>
        <FadeInWhenVisible>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">Investment</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t('pricing.title')}
            </h2>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('pricing.subtitle')}
            </p>
          </div>
        </FadeInWhenVisible>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          style={{ width: 'min(100%, 1280px)', marginInline: 'auto' }}
        >
          {pricingData.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.key}>
                <Tilt3DCard intensity={6} className="h-full w-full">
                  <div
                    className={`relative h-full w-full p-7 rounded-lg border transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                      item.popular ? 'shadow-gold/10' : ''
                    }`}
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: item.popular ? 'rgba(212, 175, 55, 0.55)' : 'var(--border-color)' }}
                  >
                    {item.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-gold to-gold-light text-black text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg shadow-gold/20">
                        Popular
                      </span>
                    )}
                    <Icon size={32} className="text-gold opacity-80 mb-6" />
                    <h3 className="font-serif text-2xl font-medium mb-3 tracking-wide" style={{ color: 'var(--text-primary)' }}>
                      {t(`services.${item.key}`)}
                    </h3>
                    <p className="text-sm uppercase tracking-widest mb-4 opacity-60" style={{ color: 'var(--text-muted)' }}>{t('pricing.starting_from')}</p>
                    <p className="text-3xl font-medium gradient-text-gold font-serif mb-8 tracking-tight">
                      {t(`pricing.${item.range}`)}
                    </p>
                    <Link
                      to="/booking"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-light transition-colors"
                    >
                      {t('pricing.custom_quote')}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
