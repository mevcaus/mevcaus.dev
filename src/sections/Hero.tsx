import InlineText from '../components/InlineText';
import RouteLine from '../components/RouteLine';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOOKING_FOR, RESUME_URL } from '../data/contact';
import { TRUCKSTOP_ROUTE } from '../data/route';
import { NAME } from '../data/site';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-name">{NAME}</h1>

        <p className="hero-lead">
          I'm a software engineering intern at Truckstop, with a BS in computer
          science from Boise State (December&nbsp;2026).{' '}
          <InlineText text={LOOKING_FOR} />
        </p>

        <p className="hero-proof hero-proof--main">
          I shipped a feature to production end to end. It's a new phone field
          on customer accounts, from Salesforce through Kafka and GraphQL to the
          Angular screen. I didn't know .NET or Angular when I started. I
          learned both on the job.
        </p>

        <p className="hero-proof">
          At Boise State's IT help desk, I also built a support assistant on
          my own. It answers questions from 20,000+ past tickets. About
          20&nbsp;coworkers use it.
        </p>

        <ul className="hero-actions" role="list">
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
          label="The phone field's eight stops"
          showLabel
        />
      </div>
    </section>
  );
}

export default Hero;
