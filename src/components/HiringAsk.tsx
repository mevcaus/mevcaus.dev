import type { ReactNode } from 'react';
import { EMAIL } from '../data/contact';
import './HiringAsk.css';

// The ask that ends every post and the /writing list, since someone who
// read this far is the reader most likely to write. Anything passed in
// (a post's way back) goes under it.
function HiringAsk({ children }: { children?: ReactNode }) {
  return (
    <footer className="hiring-ask">
      <p className="hiring-ask-text">
        I'm looking for a new grad backend or{' '}
        <span className="nowrap">full-stack</span> role starting early 2027,
        anywhere in the US. If you're hiring for one, email me at{' '}
        <a className="link" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        .
      </p>
      {children}
    </footer>
  );
}

export default HiringAsk;
