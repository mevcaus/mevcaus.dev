import type { ReactNode } from 'react';
import type { LabeledParagraph } from '../data/note';
import InlineText from './InlineText';

interface LabeledBlockProps {
  label: string;
  /** The name of the entry the block sits in. Pass it when the label
      repeats across entries ("Building and running it") or means little on
      its own in a headings list ("What it's missing"). Only screen readers
      hear it: "What it's missing (Support assistant)". In parentheses,
      since a hidden span is read with a space before it. */
  entry?: string;
  children: ReactNode;
}

/** Content under its own small heading (log.css): a story in a job entry,
    or a project's key decision, bullets, and closing note. */
export function LabeledBlock({ label, entry, children }: LabeledBlockProps) {
  return (
    <div className="log-note">
      <h4>
        {label}
        {entry && <span className="visually-hidden">{` (${entry})`}</span>}
      </h4>
      {children}
    </div>
  );
}

interface LabeledNoteProps {
  note: LabeledParagraph;
  entry?: string;
}

/** A labeled block whose body is one paragraph. */
function LabeledNote({ note, entry }: LabeledNoteProps) {
  return (
    <LabeledBlock label={note.label} entry={entry}>
      <p>
        <InlineText text={note.text} />
      </p>
    </LabeledBlock>
  );
}

export default LabeledNote;
