import { useTranslation } from 'react-i18next';
import { Scissors, Shirt, Heart, Wrench, Truck, Video } from 'lucide-react';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, Tilt3DCard } from '../shared/Animations';

const icons = [Scissors, Shirt, Heart, Wrench, Truck, Video];
const colors = ['maroon', 'gold', 'rose', 'maroon-light', 'gold-dark', 'rose-dark'];

export default function ServicesSection() {
  const { t } = useTranslation();
  const services = [
    { key: 'blouse', icon: 0, color: 0 },
    { key: 'kurti', icon: 1, color: 1 },
    { key: 'bridal', icon: 2, color: 2 },
    { key: 'alteration', icon: 3, color: 3 },
    { key: 'pickup', icon: 4, color: 4 },
    { key: 'consultation', icon: 5, color: 5 },
  ];

  return (
    <section className="py-20 lg:py-28 relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">What We Offer</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('services.title')}
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              {t('services.subtitle')}
            </p>
          </div>
        </FadeInWhenVisible>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {services.map((svc, i) => {
            const Icon = icons[svc.icon];
            return (
              <StaggerItem key={svc.key}>
                <Tilt3DCard intensity={8} className="h-full">
                  <div
                    className="group h-full p-6 rounded-2xl border transition-all duration-500 hover:shadow-xl hover:shadow-maroon/5"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={22} className="text-gold" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {t(`services.${svc.key}`)}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {t(`services.${svc.key}_desc`)}
                    </p>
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
