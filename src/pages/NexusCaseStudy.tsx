import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { nexusTechnologies, profile } from '../data/portfolio';

const retrievalStages = [
  {
    name: 'BM25',
    kind: 'LEXICAL RETRIEVAL',
    detail: 'SQLite FTS5 provides a lexical search path for matching terms in indexed document passages.',
  },
  {
    name: 'Dense search',
    kind: 'SEMANTIC RETRIEVAL',
    detail: 'FastEmbed creates embeddings for dense retrieval, adding a semantic search path alongside lexical matching.',
  },
  {
    name: 'RRF',
    kind: 'RANK FUSION',
    detail: 'Reciprocal Rank Fusion combines the ranked results from the lexical and dense retrieval paths.',
  },
  {
    name: 'Reranker',
    kind: 'CROSS-ENCODER',
    detail: 'A cross-encoder reranks the fused candidates. The reported Recall@5 benchmark includes this reranking stage.',
  },
  {
    name: 'Grounded answer',
    kind: 'LOCAL GENERATION',
    detail: 'The application uses a local Qwen GGUF model to generate an answer grounded in retrieved passages, with page-level citations.',
  },
];

function Architecture() {
  const [activeStage, setActiveStage] = useState(0);
  const current = retrievalStages[activeStage];

  return (
    <div className="architecture">
      <div className="architecture-head">
        <div><span className="case-label">SYSTEM MAP / 01</span><h2>From document<br />to grounded answer.</h2></div>
        <span className="architecture-side-note">SELECT A STAGE<br />TO INSPECT THE FLOW</span>
      </div>
      <div aria-label="NEXUS retrieval architecture stages" className="flow-map">
        <div className="flow-input">
          <span className="flow-icon">PDF</span>
          <span>DOCUMENTS</span>
          <small>Extract + OCR</small>
        </div>
        <span aria-hidden="true" className="flow-connector" />
        <div aria-label="Retrieval pipeline stage selector" className="flow-stages" role="group">
          {retrievalStages.map((stage, index) => (
            <button
              aria-pressed={activeStage === index}
              className={`flow-stage${activeStage === index ? ' is-active' : ''}`}
              data-magnetic
              key={stage.name}
              onClick={() => setActiveStage(index)}
              type="button"
            >
              <span className="flow-stage-num">0{index + 1}</span>
              <span className="flow-stage-name">{stage.name}</span>
            </button>
          ))}
        </div>
        <span aria-hidden="true" className="flow-connector" />
        <div className="flow-output">
          <span className="flow-output-mark">“</span>
          <span>ANSWER</span>
          <small>With page citations</small>
        </div>
      </div>
      <div aria-live="polite" className="stage-detail">
        <span className="stage-detail-label">{current.kind}</span>
        <p>{current.detail}</p>
        <span className="stage-detail-index">0{activeStage + 1} / 05</span>
      </div>
      <div className="architecture-legend"><span><i className="legend-dot" /> RETRIEVAL + GENERATION HAPPEN LOCALLY</span><span>INTERACTIVE SYSTEM MAP</span></div>
    </div>
  );
}

function NexusCaseStudy() {
  return (
    <main className="case-study">
      <section className="case-hero section-shell">
        <Link className="back-link" to="/#work"><ArrowLeft size={15} /> BACK TO SELECTED WORK</Link>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <Reveal><span className="case-label">PROJECT 01 &nbsp; / &nbsp; TECHNICAL CASE STUDY</span></Reveal>
            <Reveal delay={70}><h1>NEXUS<br /><span>RAG V2</span></h1></Reveal>
            <Reveal delay={140}><p>A local document intelligence and question-answering application, designed to turn PDFs into a source of grounded answers.</p></Reveal>
            <Reveal className="case-actions" delay={200}>
              <a className="button button-primary" data-magnetic href={`${profile.github}/nexus-rag`} rel="noreferrer" target="_blank">View source <Github size={16} /></a>
              <a className="button button-quiet" data-magnetic href="#architecture">Explore architecture <ArrowRight size={16} /></a>
            </Reveal>
          </div>
          <Reveal className="case-hero-art" delay={150}>
            <div aria-hidden="true" className="document-graphic">
              <div className="doc-back doc-back-one" />
              <div className="doc-back doc-back-two" />
              <div className="doc-front">
                <span className="doc-topline">N / LOCAL KNOWLEDGE SYSTEM</span>
                <span className="doc-code">01—05</span>
                <i className="doc-line doc-line-long" /><i className="doc-line" /><i className="doc-line doc-line-short" />
                <div className="doc-highlight"><span>passage</span><i /><i /></div>
                <i className="doc-line doc-line-long" /><i className="doc-line doc-line-short" />
                <span className="doc-citation">[p. 12]</span>
              </div>
              <div className="doc-orbit orbit-a" /><div className="doc-orbit orbit-b" />
              <span className="doc-art-caption">RETRIEVE → RERANK → RESPOND</span>
            </div>
          </Reveal>
        </div>
        <div className="case-meta-row">
          <div><span>TYPE</span><strong>Applied AI · Document Q&amp;A</strong></div>
          <div><span>INFERENCE</span><strong>Local model</strong></div>
          <div><span>EVALUATION</span><strong>50-question benchmark</strong></div>
          <div><span>STATUS</span><strong>Built project</strong></div>
        </div>
      </section>

      <section className="case-overview section-shell">
        <Reveal><div className="case-section-heading"><span className="case-label">01 / THE PROBLEM</span><h2>Answers should come<br />with their sources.</h2></div></Reveal>
        <Reveal delay={100}>
          <div className="case-prose">
            <p>Finding a useful detail inside a long PDF often means searching, scanning, and checking the surrounding context by hand. NEXUS RAG V2 explores a more direct workflow: ask a question in natural language, retrieve relevant passages, and receive a response grounded in those passages.</p>
            <p>The central engineering challenge is retrieval quality. Lexical matching and semantic similarity each surface different candidates; combining and reranking them creates a more deliberate path from a question to its supporting evidence.</p>
          </div>
        </Reveal>
      </section>

      <section className="case-architecture-section section-shell" id="architecture">
        <Reveal><Architecture /></Reveal>
      </section>

      <section className="case-benchmark-section section-shell">
        <Reveal>
          <div className="benchmark-feature">
            <div className="benchmark-feature-copy">
              <span className="case-label">EVALUATION / 01</span>
              <h2>A measurable<br /><em>retrieval result.</em></h2>
              <p>The supplied benchmark reports Recall@5 with reranking over 50 questions. It is presented as a retrieval measurement, not a claim about answer correctness or a comparison against other systems.</p>
              <span className="benchmark-method">RECALL@5 <i>·</i> WITH RERANKING <i>·</i> 50 QUESTIONS</span>
            </div>
            <div className="benchmark-feature-number"><strong>0.850</strong><span>RECALL@5</span><i /></div>
          </div>
        </Reveal>
      </section>

      <section className="case-decisions section-shell">
        <Reveal><div className="case-section-heading"><span className="case-label">ENGINEERING NOTES / 02</span><h2>Thoughtful choices.<br />Grounded claims.</h2></div></Reveal>
        <div className="decision-grid">
          {[
            ['Hybrid, not either/or', 'BM25 and dense retrieval bring lexical and semantic matching together; Reciprocal Rank Fusion combines their results before reranking.'],
            ['Keep inference local', 'PDF processing and Qwen GGUF inference are part of a local-first workflow rather than a hosted generation dependency.'],
            ['Show the evidence', 'Generated answers include page-level citations so readers can trace responses back to their document passages.'],
            ['Evaluate retrieval', 'Recall@5 is reported on a 50-question benchmark with reranking. No broader quality or comparative claim is implied.'],
          ].map(([title, body], index) => (
            <Reveal delay={(index % 2) * 70} key={title}>
              <article className="decision-card"><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-tech-section section-shell">
        <Reveal>
          <div className="case-tech-panel">
            <div><span className="case-label">IMPLEMENTATION / 03</span><h2>Built to work<br />as a whole system.</h2></div>
            <div className="case-tech-list">
              {[
                ['Application', 'Python 3.13 · FastAPI · React'],
                ['Retrieval', 'SQLite FTS5 · BM25 · FastEmbed · Dense Retrieval · RRF'],
                ['Models', 'ONNX · Cross-Encoder Reranking · Qwen GGUF'],
                ['Documents', 'PDF extraction · OCR · Page-level citations'],
                ['Quality', 'Automated tests'],
              ].map(([label, value]) => <div className="case-tech-item" key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
            <div className="case-tech-chips">{nexusTechnologies.map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}</div>
          </div>
        </Reveal>
      </section>

      <section className="case-next section-shell">
        <Reveal>
          <div className="case-next-panel">
            <span className="case-label">NEXT / SELECTED WORK</span>
            <h2>Back to the<br /><em>bigger picture.</em></h2>
            <div className="case-next-actions">
              <Link className="button button-primary" data-magnetic to="/#work">View all projects <ArrowRight size={16} /></Link>
              <a aria-label="Open NEXUS RAG V2 on GitHub in a new tab" className="text-link" href={`${profile.github}/nexus-rag`} rel="noreferrer" target="_blank">Repository <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default NexusCaseStudy;
