import type { LabeledParagraph } from '../data/note';
import InlineText from './InlineText';

interface LabeledNoteProps {
  note: LabeledParagraph;
  /** The name of the entry the note sits in. Projects pass it for every
      closing note, since a label like "What it's missing" means little on
      its own in a headings list. Only screen readers hear it: "What it's
      missing (Support assistant)". In parentheses, since a hidden span is
      read with a space before it. */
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
