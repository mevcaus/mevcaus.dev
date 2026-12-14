import { scrollToSection } from '../utils/scroll';
import SocialLinks from '../components/SocialLinks';

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm Mev</p>
        <h1 className="hero-name">
          Mevludin<br />
          <span className="hero-name-accent">Causevic</span>
        </h1>
        <p className="hero-title">Software Engineer</p>
        <p className="hero-tagline">
          Software engineering intern at Truckstop, where I've shipped a
          feature to production end to end in Angular, .NET, Kafka, and
          GraphQL. CS senior at Boise State, graduating December 2026 and
          looking for new grad roles starting early 2027.
        </p>
        <div className="hero-cta-group">
          <button
            className="hero-cta hero-cta-primary"
            onClick={() => scrollToSection('projects')}
          >
            View My Work →
          </button>
          <a
            href="/resume.pdf"
            className="hero-cta hero-cta-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé ↗
          </a>
        </div>
        <SocialLinks className="hero-socials" />
      </div>
    </section>
  );
}

export default Hero;
