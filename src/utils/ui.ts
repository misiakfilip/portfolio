// Shared control classes (rules in ANTI_SLOP.md). Cards, panels and images have no radius.
const control =
  'inline-flex items-center justify-center gap-2 min-h-11 min-w-11 px-4 py-2 rounded-(--radius-control) border font-semibold transition-[color,border-color]';

export const primaryButton = `${control} bg-btn border-btn text-on-btn hover:bg-btn-hover`;
export const secondaryButton = `${control} border-line text-fg hover:border-accent`;
export const iconButton =
  'inline-flex items-center justify-center size-11 rounded-(--radius-control) text-body hover:text-accent transition-[color,border-color]';
/** Page column: every section shares the header's left edge. */
export const container = 'max-w-7xl mx-auto px-4 sm:px-6';
export const sectionTitle = 'text-3xl md:text-4xl font-bold text-fg mb-8';
