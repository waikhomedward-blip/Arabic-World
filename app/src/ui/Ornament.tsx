// Ornament: an eight-pointed star (two overlapping squares, the khatam of Hijazi woodwork), drawn procedurally.
// Pure geometry: no figures, no calligraphy, no religious text. Used sparingly as a hairline divider.
export function StarRule() {
  return (
    <div className="star-rule" aria-hidden>
      <span /><svg width="24" height="24" viewBox="0 0 24 24"><path d="M20.50 12.00 L12.00 20.50 L3.50 12.00 L12.00 3.50 Z M18.01 18.01 L5.99 18.01 L5.99 5.99 L18.01 5.99 Z" fill="none" stroke="currentColor" strokeWidth="1" /></svg><span />
    </div>
  );
}
