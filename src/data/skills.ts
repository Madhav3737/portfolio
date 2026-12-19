export type SkillGroup = {
  id: string
  title: string
  summary: string
  items: Array<{ name: string; evidence: string }>
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    title: 'AI & Intelligence',
    summary: 'Models, retrieval, and evaluation habits, tied to actual project work.',
    items: [
      { name: 'Machine learning', evidence: 'SMS Spam Detector; ML coursework' },
      { name: 'NLP', evidence: 'SMS preprocessing, TF-IDF, classical classifiers' },
      { name: 'Computer vision', evidence: 'City Cleanliness YOLO service' },
      { name: 'RAG', evidence: 'NutriMind retrieval pipeline' },
      { name: 'LLM applications', evidence: 'NutriMind generation path; internship RAG work' },
      { name: 'AI evaluation concepts', evidence: 'Qualizeal internship: metrics and test planning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    summary: 'APIs and services that have to hold the model work together.',
    items: [
      { name: 'Python', evidence: 'NutriMind, spam detector, YOLO API' },
      { name: 'FastAPI', evidence: 'NutriMind backend; cleanliness inference API' },
      { name: 'Node.js / Express', evidence: 'City Cleanliness API; internship backend work' },
      { name: 'REST APIs', evidence: 'NutriMind, cleanliness, internship' },
      { name: 'JWT authentication', evidence: 'NutriMind; internship auth work' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Interfaces for the systems above, not a separate design practice.',
    items: [
      { name: 'JavaScript', evidence: 'Web technologies coursework and project UIs' },
      { name: 'React', evidence: 'NutriMind and City Cleanliness clients' },
      { name: 'TypeScript', evidence: 'NutriMind frontend' },
      { name: 'Vite', evidence: 'NutriMind and this portfolio' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Databases',
    summary: 'Storage choices follow the project, not a badge list.',
    items: [
      { name: 'PostgreSQL', evidence: 'NutriMind; internship schema and query work' },
      { name: 'SQL', evidence: 'DBMS coursework and project schemas' },
      { name: 'MongoDB', evidence: 'City Cleanliness reports' },
      { name: 'FAISS / vector search', evidence: 'NutriMind retrieval index' },
    ],
  },
  {
    id: 'physical',
    title: 'Connected & Physical Systems',
    summary: 'IoT and control concepts from coursework, plus one compiled microcontroller experiment.',
    items: [
      { name: 'IoT architecture', evidence: 'NPTEL Introduction to Internet of Things notes' },
      { name: 'Sensing and actuation', evidence: 'IoT course notes on sensors, transducers, and actuators' },
      { name: 'MQTT / constrained protocols', evidence: 'IoT networking notes: MQTT, CoAP, 6LoWPAN' },
      { name: 'ESP8266 / NodeMCU', evidence: 'PlatformIO LED-control firmware' },
      { name: 'Digital logic', evidence: 'DLD coursework' },
    ],
  },
  {
    id: 'infra',
    title: 'Infrastructure & Tools',
    summary: 'The working environment around the applications.',
    items: [
      { name: 'Docker / Compose', evidence: 'NutriMind multi-service setup' },
      { name: 'Git / GitHub', evidence: 'Public project repositories' },
      { name: 'Linux', evidence: 'Daily development environment' },
    ],
  },
]
