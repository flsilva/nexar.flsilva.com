/*
 * The 12-column grid every page is set on (4 columns on small screens). Shown by
 * the "Grid" checkbox in the header, with CSS only: see globals.css.
 */
export const GridOverlay = () => (
  <div className="grid-overlay page-grid" aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => (
      <i key={i} style={{ transitionDelay: `${i * 20}ms` }} />
    ))}
  </div>
);
