import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../data/contact';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <h1 className="hero-name">Mev Causevic</h1>

        <p className="hero-lead">
          I'm a software engineering intern at Truckstop. I'm looking for a new
          grad backend or full-stack role starting early 2027, anywhere in the
          US.
        </p>

        <p className="hero-proof">
          I shipped a new phone field on customer accounts to production, end
          to end. It starts in Salesforce, goes through the database and a
          Kafka producer and consumer, and reaches the Angular screen through
          GraphQL. I didn't know .NET or Angular when I started. I learned both
          on the job.
        </p>

        <p className="hero-school">
          BS Computer Science, Boise State University, December 2026
        </p>

        <ul className="hero-actions">
          <li>
            <a className="button button--primary" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </li>
          <li>
            <a className="button" href={RESUME_URL}>
              Resume (PDF)
            </a>
          </li>
          <li>
            <a className="text-link" href={GITHUB_URL}>
              GitHub
            </a>
          </li>
          <li>
            <a className="text-link" href={LINKEDIN_URL}>
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Hero;
