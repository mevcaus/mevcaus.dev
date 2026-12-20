import { EMAIL, MAILTO, OPEN_TO } from '../data/contact';
import InlineText from './InlineText';
import './OpenToNote.css';

// What I'm looking for and where to write, in small type near the top of a
// page someone may land on from a shared link: a post's date column
// (PostAside) and, on phones, /writing's byline. No label before the
// address: it would wrap alone in the 160px tablet column.
function OpenToNote() {
  return (
    <p className="open-note">
      <InlineText text={OPEN_TO} />
      <br />
      <a className="link meta-link" href={MAILTO}>
        {EMAIL}
      </a>
    </p>
  );
}

export default OpenToNote;
