import type { LabeledParagraph } from '../data/note';
import InlineText from './InlineText';

interface LabeledNoteProps {
  note: LabeledParagraph;
  /** The name of the entry the note sits in. Projects pass it for every
      closing note, since its label repeats across entries ("What I'd
      change"). Only screen readers hear it, so a headings list says
      "What I'd change (GoProxy)", not the same words twice. In
      parentheses, since a hidden span is read with a space before it. */
  entry?: string;
}

/** A paragraph under its own small heading (log.css): a story in a job
    entry, or a project's key decision and what I'd change. */
function LabeledNote({ note, entry }: LabeledNoteProps) {
  return (
    <div className="log-note">
      <h4>
        {note.label}
        {entry && <span className="visually-hidden">{` (${entry})`}</span>}
      </h4>
      <p>
        <InlineText text={note.text} />
      </p>
    </div>
  );
}

export default LabeledNote;
