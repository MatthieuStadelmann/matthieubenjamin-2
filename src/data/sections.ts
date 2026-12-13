/**
 * The one-pager's sections the menu links to, in page order: `id` is the
 * section's anchor (Section's `id`), `label` its name in the menu.
 */
export const menuSections = [
  { id: 'about', label: 'About' },
  { id: 'classes', label: 'Classes' },
  { id: 'label', label: 'Label' },
  { id: 'mixes', label: 'Mixes' },
  { id: 'dates', label: 'Dates' },
  { id: 'discography', label: 'Discography' },
  { id: 'flyers', label: 'Flyers' },
] as const;

/** Every section's anchor: the menu's, and the ones it leaves out (HÖR set, Supports). */
export type SectionId = (typeof menuSections)[number]['id'] | 'set' | 'support';
