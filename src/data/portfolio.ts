/**
 * Single source of truth for every fact shown on the site.
 * Only information supplied by the owner lives here: no invented dates,
 * responsibilities, metrics or credentials.
 */

export const profile = {
  name: 'Mohammed Ashiq M',
  location: 'Chennai, India',
  email: 'md.ashiq2008@gmail.com',
  github: 'https://github.com/mdashiq2008-ops',
  linkedin: 'https://www.linkedin.com/in/mohammed-ashiq-392597399',
  school: 'The New College, Chennai',
  degree: 'B.Sc. Computer Science with Artificial Intelligence',
  year: 'Second year',
  graduation: '2028',
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navItems)[number]['id'];

export const aboutParagraphs = [
  "I'm Mohammed Ashiq M, a Computer Science with Artificial Intelligence student at The New College, Chennai.",
  'I enjoy building practical applications using Python, Generative AI, document intelligence, and modern software technologies.',
  'My interests include RAG systems, hybrid search, machine learning, and creating useful AI-powered solutions.',
];

export const nexus = {
  title: 'NEXUS RAG V2',
  repo: 'https://github.com/mdashiq2008-ops/nexus-rag',
  summary:
    'A local document intelligence and Retrieval-Augmented Generation application. It processes uploaded PDF documents, retrieves relevant passages using hybrid search, and generates grounded responses with page-level citations.',
  benchmark: { metric: 'Recall@5', value: 0.85, note: 'Measured on a 50-question benchmark with reranking.' },
  stack: [
    { group: 'Application', items: ['Python 3.13', 'FastAPI', 'React', 'SQLite FTS5'] },
    { group: 'Documents', items: ['PDF extraction', 'OCR'] },
    { group: 'Retrieval', items: ['BM25', 'Dense retrieval', 'FastEmbed', 'ONNX', 'Reciprocal Rank Fusion', 'Cross-encoder reranking'] },
    { group: 'Generation', items: ['Qwen GGUF'] },
  ],
} as const;

export interface FlowNode {
  id: string;
  label: string;
  tech: string;
  text: string;
}

export const flowNodes: FlowNode[] = [
  { id: 'query', label: 'Question', tech: 'React → FastAPI', text: 'A question typed into the React interface reaches the FastAPI backend and starts two searches at once.' },
  { id: 'bm25', label: 'Keyword search', tech: 'BM25 · SQLite FTS5', text: 'BM25 ranks pages by how well their words match the question, using SQLite FTS5.' },
  { id: 'dense', label: 'Meaning search', tech: 'Dense retrieval · FastEmbed · ONNX', text: 'Dense retrieval compares embeddings made by FastEmbed on ONNX, so a page can match by meaning even when the words differ.' },
  { id: 'rrf', label: 'Rank fusion', tech: 'Reciprocal Rank Fusion', text: 'Reciprocal Rank Fusion merges the keyword and meaning rankings into one candidate list.' },
  { id: 'rerank', label: 'Reranking', tech: 'Cross-encoder', text: 'A cross-encoder rereads each candidate together with the question and reorders them. The 0.850 Recall@5 result was measured with reranking on.' },
  { id: 'llm', label: 'Answer', tech: 'Qwen GGUF', text: 'A local Qwen model in GGUF format writes a response grounded in the passages that survived reranking.' },
  { id: 'cite', label: 'Citations', tech: 'Page-level', text: 'Each response points back to the pages it was built from, so every claim can be checked against the source PDF.' },
];

export const restaurant = {
  title: 'RESTAURANT DATA ANALYSIS',
  org: 'Cognifyz Technologies',
  summary:
    'An internship project exploring a restaurant dataset: cleaning it first, then looking at cuisine distribution, ratings, price ranges and city-level patterns, and presenting the findings as charts.',
  stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Excel'],
  facets: [
    { id: 'clean', label: 'Data cleaning', text: 'Getting the dataset into a consistent shape before any analysis begins.' },
    { id: 'cuisine', label: 'Cuisine distribution', text: 'Which cuisines the dataset contains and how they are spread across restaurants.' },
    { id: 'rating', label: 'Rating analysis', text: 'How customer ratings are distributed and what they relate to.' },
    { id: 'price', label: 'Price-range analysis', text: 'How restaurants spread across price ranges.' },
    { id: 'city', label: 'City-based insights', text: 'How the picture changes from one city to another.' },
  ],
} as const;

export const experience = [
  { id: 'cognifyz', role: 'Data Analytics Intern', org: 'Cognifyz Technologies', link: { label: 'See the internship project', target: 'restaurant' } },
  { id: 'saiket', role: 'Machine Learning Intern', org: 'Saiket Systems', link: null },
] as const;

export const certifications = [
  { name: 'Introduction to Generative AI', issuer: 'Google Cloud' },
  { name: 'Prompt Engineering', issuer: 'Google' },
  { name: 'Google Cloud Prompt Engineering Guide', issuer: '' },
  { name: 'Claude 101', issuer: 'Anthropic' },
  { name: 'Data Visualization with Power BI', issuer: '' },
  { name: 'Introduction to SQL', issuer: 'DataCamp' },
  { name: 'Data Analytics', issuer: '' },
] as const;

export const skillGroups = [
  { id: 'programming', label: 'Programming', items: ['Python', 'Basic Web Development'] },
  { id: 'ai', label: 'Artificial Intelligence', items: ['Machine Learning Fundamentals', 'Generative AI', 'Prompt Engineering', 'RAG', 'Hybrid Search', 'Document Intelligence'] },
  { id: 'data', label: 'Data', items: ['Pandas', 'NumPy', 'Matplotlib', 'Power BI', 'Excel', 'SQL'] },
  { id: 'tech', label: 'Technologies', items: ['React', 'FastAPI', 'SQLite', 'ONNX', 'Git', 'GitHub'] },
] as const;
