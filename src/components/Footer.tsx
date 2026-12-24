import { LINKEDIN_URL, RESUME_URL } from '../data/contact';
import { SOURCE_URL } from '../data/site';
import TextLink from './TextLink';
import './Footer.css';

interface FooterProps {
  home: boolean;
}

// One line on every page: what the site runs on and where its code is
// (screen readers hear "for this site", since in a list of links "Source on
// GitHub" could be my profile), plus the resume, since the
// header drops its Resume link on phones, and LinkedIn, since posts and
// /writing have no other link to it. The home page leaves those two out:
// Contact, right above the footer, already links both.
function Footer({ home }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-text">
          Built with React and TypeScript, hosted on Cloudflare Pages.
        </p>
        <ul className="site-footer-links" role="list">
          <li>
            <TextLink href={SOURCE_URL}>
              Source on GitHub<span className="visually-hidden"> for this site</span>
            </TextLink>
          </li>
          {!home && (
            <>
              <li>
                <TextLink href={RESUME_URL}>Resume (PDF)</TextLink>
              </li>
              <li>
                <TextLink href={LINKEDIN_URL}>LinkedIn</TextLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
