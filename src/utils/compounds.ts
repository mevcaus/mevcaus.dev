export interface ProsePiece {
  text: string;
  // A hyphenated word ("lock-free", "first-generation") to keep on one line.
  whole: boolean;
}

// The capture group puts each hyphenated word at an odd index of the split.
// Letters and digits in any script, so "naïve-looking" is one word.
const COMPOUND = /([\p{L}\p{N}_]+(?:-[\p{L}\p{N}_]+)+)/u;

// Splits prose into hyphenated words and the text around them, so a line
// never breaks at a word's hyphen. A word longer than maxLength may still
// break, so it can't push past a phone's text column.
export function splitCompounds(prose: string, maxLength: number): ProsePiece[] {
  return prose
    .split(COMPOUND)
    .flatMap((text, i) =>
      text === '' ? [] : [{ text, whole: i % 2 === 1 && text.length <= maxLength }],
    );
}
