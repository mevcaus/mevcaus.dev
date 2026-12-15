import RouteLine from '../components/RouteLine';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../data/contact';
import { TRUCKSTOP_ROUTE } from '../data/route';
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
          to end. It took about 6 weeks and crosses eight stops, from
          Salesforce to the Angular screen. I didn't know .NET or Angular when
          I started. I learned both on the job.
        </p>

        <p className="hero-proof">
          I also built a support assistant for Boise State's IT help desk, on
          my own. It answers questions from 20,000+ past tickets. About
          20&nbsp;coworkers use it.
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

        <RouteLine
          stops={TRUCKSTOP_ROUTE}
          label="The phone field's eight stops, in order"
        />
      </div>
    </section>
  );
}

export default Hero;
