/** Thin viewport frame, corner ticks and a faint technical grid. Purely decorative. */
export default function Frame() {
  return (
    <>
      <div className="chrome-grid" aria-hidden="true" />
      <div className="chrome-frame" aria-hidden="true">
        <i className="tick tl" />
        <i className="tick tr" />
        <i className="tick bl" />
        <i className="tick br" />
      </div>
    </>
  );
}
