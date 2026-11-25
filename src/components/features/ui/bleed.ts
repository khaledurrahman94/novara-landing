/**
 * Laptop and up: pull a visual a little past the band's border line (up to 1.5rem beyond it)
 * while keeping at least 2.5rem to the screen edge; on narrow laptops it simply sits at the border.
 * 4.5rem = the band's 3rem padding + 1.5rem overhang. Full class strings so Tailwind can find them.
 */
export const bleed = {
  left: 'lg:-ml-[max(0px,min(4.5rem,calc((100vw-min(100vw,75rem))/2+0.5rem)))]',
  right: 'lg:-mr-[max(0px,min(4.5rem,calc((100vw-min(100vw,75rem))/2+0.5rem)))]',
} as const;
