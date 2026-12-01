import { useReducedMotion } from '../../hooks/useMedia';

const PATH = 'M178 130 C 250 130 262 130 330 130 S 470 130 540 130';

/**
 * Schematic of document ingestion: a page is scanned, text is lifted off it and flows
 * through extraction and OCR into the search index. It is an illustration, not live output.
 */
export default function DocumentScan() {
  const reduce = useReducedMotion();
  return (
    <figure className="scan">
      <svg viewBox="0 0 720 260" role="img" aria-label="Schematic: a PDF page is scanned, its text is extracted and indexed for search.">
        <g className="scan-page">
          <rect x="40" y="40" width="138" height="180" rx="4" className="s-outline" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x="58" y={62 + i * 17} width={i % 4 === 3 ? 62 : 102} height="5" rx="2.5" className="s-bar" style={{ ['--i' as string]: i }} />
          ))}
          <rect x="40" y="40" width="138" height="2" className="s-beam" />
        </g>

        <path d={PATH} className="s-wire" />
        <g className="s-stage"><rect x="318" y="100" width="62" height="60" rx="4" className="s-outline" /><path d="M334 122 h30 M334 132 h22 M334 142 h28" className="s-glyph" /></g>
        <g className="s-stage"><rect x="404" y="100" width="62" height="60" rx="4" className="s-outline" /><path d="M420 116 h8 v-0 M420 116 v10 M420 116 h30 M450 116 v10 M420 146 v-10 M420 146 h30 M450 146 v-10" className="s-glyph" /></g>

        <g className="s-index">
          <ellipse cx="620" cy="96" rx="52" ry="14" className="s-outline" />
          <path d="M568 96 v28 a52 14 0 0 0 104 0 v-28" className="s-outline" />
          <path d="M568 124 v28 a52 14 0 0 0 104 0 v-28" className="s-outline" />
          <path d="M568 152 v28 a52 14 0 0 0 104 0 v-28" className="s-outline" />
        </g>

        {!reduce &&
          [0, 1, 2, 3].map((i) => (
            <rect key={i} width="16" height="5" rx="2.5" className="s-chip" y="-2.5" x="-8">
              <animateMotion dur="3.4s" begin={`${i * 0.85}s`} repeatCount="indefinite" path={PATH} />
            </rect>
          ))}
      </svg>
      <figcaption className="scan-caption">
        <span><b>Upload</b>PDF documents go in</span>
        <span><b>Extract</b>PDF extraction and OCR turn pages into text</span>
        <span><b>Index</b>SQLite FTS5 and embeddings make it searchable</span>
      </figcaption>
    </figure>
  );
}
