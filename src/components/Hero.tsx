import { Link } from 'react-router-dom';
import { PROFILE } from '@/config/profile';
import { HERO } from '@/config/homepage';

const Hero = () => (
  <section id="hero" className="portfolio-hero" aria-labelledby={HERO.titleId}>
    <div className="portfolio-hero-content">
      <div className="mb-8">
        <h1 className="portfolio-hero-title" id={HERO.titleId}>
          {PROFILE.fullName}
        </h1>
        <p className="portfolio-hero-role">{HERO.role}</p>
        <p className="mt-3 text-muted-foreground">{HERO.description}</p>
      </div>
      <Link to={HERO.href} className="portfolio-hero-action gradient-primary">
        {HERO.action}
      </Link>
    </div>
  </section>
);

export default Hero;
