import { useTranslation } from 'react-i18next';
import { Scissors, Shirt, Heart, Wrench, Truck, Video } from 'lucide-react';
import { FadeInWhenVisible, StaggerContainer, StaggerItem, Tilt3DCard } from '../shared/Animations';
import Container from '../layout/Container';

const icons = [Scissors, Shirt, Heart, Wrench, Truck, Video];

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
    <section className="relative py-20 lg:py-24" id="services">
      <Container>
        <FadeInWhenVisible>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">What We Offer</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t('services.title')}
            </h2>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('services.subtitle')}
            </p>
          </div>
        </FadeInWhenVisible>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.1}
          style={{
            width: 'min(100%, 1280px)',
            marginInline: 'auto',
          }}
        >
          {services.map((svc) => {
            const Icon = icons[svc.icon];
            return (
              <StaggerItem key={svc.key}>
                <Tilt3DCard intensity={8} className="h-full">
                  <div
                    className="group h-full p-7 rounded-lg border transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/10"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                  >
                    <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-all duration-500">
                      <Icon size={24} className="text-gold" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium mb-3 tracking-wide" style={{ color: 'var(--text-primary)' }}>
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
      </Container>
    </section>
  );
}
