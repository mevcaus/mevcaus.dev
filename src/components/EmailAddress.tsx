import { EMAIL } from '../data/contact';

const [USER, DOMAIN] = EMAIL.split('@');

// The address, free to break after its @ when large text on a narrow phone
// makes it wider than the line. The span keeps it one piece inside a flex
// button. Its link takes aria-label={EMAIL}, since Chromium reads the break
// as a space.
function EmailAddress() {
  return (
    <span>
      {USER}@<wbr />
      {DOMAIN}
    </span>
  );
}

export default EmailAddress;
