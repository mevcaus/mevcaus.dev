import type { LabeledParagraph } from '../data/note';
import InlineText from './InlineText';

/** A paragraph under its own small heading (log.css): a story in a job
    entry, or a project's key decision and what I'd change. */
function LabeledNote({ note }: { note: LabeledParagraph }) {
  return (
    <div className="log-note">
      <h4>{note.label}</h4>
      <p>
        <InlineText text={note.text} />
      </p>
    </div>
  );
}

export default LabeledNote;
