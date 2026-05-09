import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  CalendarCheck,
  Heart,
  MessageCircle,
  Package,
  Scissors,
  Shirt,
  Sparkles,
  Star,
  Truck,
  Video,
  VideoIcon,
  Wrench,
} from 'lucide-react';

const heroImage = '/images/bridal-blouse.png';
const services = [
  { key: 'blouse', icon: Scissors },
  { key: 'kurti', icon: Shirt },
  { key: 'bridal', icon: Heart },
  { key: 'alteration', icon: Wrench },
  { key: 'pickup', icon: Truck },
  { key: 'consultation', icon: Video },
];
const processSteps = [
  { key: 'step1', icon: CalendarCheck },
  { key: 'step2', icon: VideoIcon },
  { key: 'step3', icon: Scissors },
  { key: 'step4', icon: Package },
];
const pricing = [
  { key: 'blouse', icon: Scissors, range: 'blouse_range' },
  { key: 'kurti', icon: Shirt, range: 'kurti_range' },
  { key: 'bridal', icon: Heart, range: 'bridal_range', popular: true },
  { key: 'alteration', icon: Wrench, range: 'alteration_range' },
];
const testimonials = [
  { name: 'Priya Sharma', location: 'Kolkata', rating: 5, text: 'Absolutely stunning bridal blouse! The fitting was perfect and the work was exquisite. Chandrima understood exactly what I wanted.', service: 'Bridal Blouse' },
  { name: 'Ananya Das', location: 'Howrah', rating: 5, text: 'Best tailoring experience ever. The video consultation made everything so convenient. My kurti turned out exactly as I imagined!', service: 'Designer Kurti' },
  { name: 'Ritu Banerjee', location: 'Salt Lake', rating: 5, text: 'The pickup and delivery service is a lifesaver! Quality of stitching is top-notch. Have been a repeat customer for 2 years.', service: 'Custom Blouse' },
];

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="home-redesign">
      <section className="home-hero">
        <img src={heroImage} alt="Bridal blouse" className="home-hero__image" />
        <div className="home-hero__shade" />
        <div className="home-hero__content">
          <div className="home-hero__copy">
            <p className="home-eyebrow home-eyebrow--inline">
              <Star size={16} />
              {t('hero.badge')}
            </p>
            <h1>{t('hero.title')}</h1>
            <p className="home-hero__subtitle">{t('hero.subtitle')}</p>
            <div className="home-actions">
              <Link to="/booking" className="home-button home-button--gold">
                {t('hero.cta_book')}
                <ArrowRight size={17} />
              </Link>
              <Link to="/gallery" className="home-button home-button--ghost">
                <Sparkles size={17} />
                {t('hero.cta_gallery')}
              </Link>
            </div>
            <div className="home-stats">
              <div>
                <strong>500+</strong>
                <span>{t('hero.stats_clients', { defaultValue: 'Happy Clients' })}</span>
              </div>
              <div>
                <strong>1000+</strong>
                <span>{t('hero.stats_designs', { defaultValue: 'Designs' })}</span>
              </div>
            </div>
          </div>
          <aside className="home-hero__note">
            <strong>Bridal Blouse</strong>
            <span>₹3,000+</span>
            <p>Hand-finished bridal pieces with fit-first consultation and doorstep service.</p>
          </aside>
        </div>
      </section>

      <section className="home-section" id="services">
        <div className="home-container">
          <header className="home-section__head">
            <p className="home-eyebrow">What We Offer</p>
            <h2>{t('services.title')}</h2>
            <p>{t('services.subtitle')}</p>
          </header>
          <div className="home-card-grid home-card-grid--three">
            {services.map(({ key, icon: Icon }) => (
              <article className="home-card" key={key}>
                <span className="home-icon"><Icon size={24} /></span>
                <h3>{t(`services.${key}`)}</h3>
                <p>{t(`services.${key}_desc`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted">
        <div className="home-container">
          <header className="home-section__head">
            <p className="home-eyebrow">Simple Process</p>
            <h2>{t('process.title')}</h2>
            <p>{t('process.subtitle')}</p>
          </header>
          <div className="home-card-grid home-card-grid--four">
            {processSteps.map(({ key, icon: Icon }, index) => (
              <article className="home-card home-card--center" key={key}>
                <span className="home-step">{index + 1}</span>
                <span className="home-icon"><Icon size={24} /></span>
                <h3>{t(`process.${key}`)}</h3>
                <p>{t(`process.${key}_desc`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <header className="home-section__head">
            <p className="home-eyebrow">Investment</p>
            <h2>{t('pricing.title')}</h2>
            <p>{t('pricing.subtitle')}</p>
          </header>
          <div className="home-card-grid home-card-grid--four">
            {pricing.map(({ key, range, icon: Icon, popular }) => (
              <article className={`home-card home-price ${popular ? 'home-price--popular' : ''}`} key={key}>
                {popular && <span className="home-badge">Popular</span>}
                <span className="home-icon"><Icon size={24} /></span>
                <h3>{t(`services.${key}`)}</h3>
                <p className="home-price__label">{t('pricing.starting_from')}</p>
                <strong>{t(`pricing.${range}`)}</strong>
                <Link to="/booking">
                  {t('pricing.custom_quote')}
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted">
        <div className="home-container home-container--narrow">
          <header className="home-section__head">
            <p className="home-eyebrow">Testimonials</p>
            <h2>{t('testimonials.title')}</h2>
          </header>
          <div className="home-testimonials">
            {testimonials.map((item) => (
              <article className="home-testimonial" key={item.name}>
                <p>"{item.text}"</p>
                <div className="home-stars">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} size={15} />
                  ))}
                </div>
                <strong>{item.name}</strong>
                <span>{item.location} - {item.service}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-container home-cta__inner">
          <Sparkles size={32} />
          <h2>{t('cta.title')}</h2>
          <p>{t('cta.subtitle')}</p>
          <div className="home-actions home-actions--center">
            <Link to="/booking" className="home-button home-button--gold">
              {t('cta.button')}
              <ArrowRight size={17} />
            </Link>
            <button className="home-button home-button--ghost" type="button">
              <MessageCircle size={17} />
              {t('cta.ai_button')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
