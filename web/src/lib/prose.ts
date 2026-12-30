// The shape of a text page. The texts are in src/messages/<language>.

export interface Section {
  heading: string;
  /** An optional anchor (id) for the section, so a link can open the page at it. */
  id?: string;
  /** Paragraphs. A fenced block is code; a `text` block is a line to copy. */
  body: string[];
  /** An optional table after the paragraphs. Cells take the same marks as the paragraphs. */
  table?: { head: string[]; rows: string[][] };
  /** Optional paragraphs after the table. */
  after?: string[];
}

/** A text page: its title, the line under it, the meta description and the sections. */
export interface ProseText {
  title: string;
  lead: string;
  description: string;
  sections: Section[];
}

/** A block of a legal page: a paragraph, a list, or a table. */
export type LegalBlock = string | string[] | { head: string[]; rows: string[][] };

export interface LegalText {
  title: string;
  description: string;
  /** The line under the title. {date} is the day of the last change. */
  intro: string;
  sections: { heading: string; blocks: LegalBlock[] }[];
}
