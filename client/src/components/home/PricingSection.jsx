import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, Tilt3DCard } from '../shared/Animations';
import { Scissors, Shirt, Heart, Wrench, ArrowRight } from 'lucide-react';

const pricingData = [
  { key: 'blouse', icon: Scissors, range: 'blouse_range', popular: false },
  { key: 'kurti', icon: Shirt, range: 'kurti_range', popular: false },
  { key: 'bridal', icon: Heart, range: 'bridal_range', popular: true },
  { key: 'alteration', icon: Wrench, range: 'alteration_range', popular: false },
];

export default function PricingSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-28 relative z-20 mb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">Investment</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('pricing.title')}
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              {t('pricing.subtitle')}
            </p>
          </div>
        </FadeInWhenVisible>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pricingData.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.key}>
                <Tilt3DCard intensity={6} className="h-full w-full">
                  <div
                    className={`relative h-full w-full p-6 rounded-2xl border transition-all duration-500 hover:shadow-xl ${
                      item.popular ? 'border-gold/40 shadow-gold/10' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: item.popular ? 'rgba(212,175,55,0.4)' : 'var(--border-color)',
                    }}
                  >
                    {item.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-gold to-gold-light text-black text-xs font-bold rounded-full">
                        Popular
                      </span>
                    )}
                    <Icon size={28} className="text-gold mb-4" />
                    <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {t(`services.${item.key}`)}
                    </h3>
                    <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>{t('pricing.starting_from')}</p>
                    <p className="text-2xl font-bold gradient-text-gold font-serif mb-4">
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
      </div>
    </section>
  );
}
