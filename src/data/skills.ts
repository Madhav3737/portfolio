export type SkillGroup = {
  id: string
  title: string
  summary: string
  items: Array<{ name: string; evidence: string }>
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Software Engineering',
    summary: 'Full-stack and backend work from verified projects and internship.',
    items: [
      { name: 'Python', evidence: 'NutriMind, spam detector, YOLO API' },
      { name: 'FastAPI', evidence: 'NutriMind backend; cleanliness inference API' },
      { name: 'Node.js / Express', evidence: 'City Cleanliness API; internship backend work' },
      { name: 'REST APIs', evidence: 'NutriMind, cleanliness, internship' },
      { name: 'JWT authentication', evidence: 'NutriMind; internship auth work' },
      { name: 'React / TypeScript', evidence: 'NutriMind and City Cleanliness clients; this portfolio' },
    ],
  },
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
    id: 'devops',
    title: 'DevOps & Software Quality',
    summary: 'Delivery and testing explored in projects and learning — not production SRE claims.',
    items: [
      { name: 'Docker / Compose', evidence: 'NutriMind multi-service setup; Dockerfile exploration (declared)' },
      { name: 'Container concepts', evidence: 'Images, layers, port mapping — declared study' },
      { name: 'GitHub Actions', evidence: 'Workflow YAML and CI concepts — declared exploration' },
      { name: 'Jenkins', evidence: 'Pipeline stages and build automation — declared exploration' },
      { name: 'Unit testing', evidence: 'Assertions, isolation, CI integration — declared exploration' },
    ],
  },
  {
    id: 'networks',
    title: 'Networks & Infrastructure',
    summary: 'Computer networks coursework plus declared ongoing study of protocols and troubleshooting.',
    items: [
      { name: 'TCP/IP & OSI concepts', evidence: 'Computer Networks coursework; personal study' },
      { name: 'DNS / DHCP / HTTP(S)', evidence: 'CN materials; systems section visualizations' },
      { name: 'Subnetting & routing concepts', evidence: 'Declared networking interest — not CCNA' },
      { name: 'Linux environments', evidence: 'Kali Linux daily OS since 11th standard (declared)' },
      { name: 'CLI networking utilities', evidence: 'Declared Linux workflow practice' },
    ],
  },
  {
    id: 'physical',
    title: 'Physical & Connected Systems',
    summary: 'IoT and control concepts from coursework, plus one compiled microcontroller experiment.',
    items: [
      { name: 'IoT architecture', evidence: 'NPTEL Introduction to Internet of Things notes' },
      { name: 'Sensing and actuation', evidence: 'IoT course notes on sensors and actuators' },
      { name: 'MQTT / constrained protocols', evidence: 'IoT networking notes: MQTT, CoAP, 6LoWPAN' },
      { name: 'ESP8266 / NodeMCU', evidence: 'PlatformIO LED-control firmware' },
      { name: 'Digital logic', evidence: 'DLD coursework' },
    ],
  },
  {
    id: 'security-explore',
    title: 'Security Exploration',
    summary: 'Tools used to understand communication and exposure — not professional security work.',
    items: [
      { name: 'Wireshark', evidence: 'Packet capture and protocol inspection — declared exploration' },
      { name: 'Nmap', evidence: 'Discovery and port awareness in learning contexts' },
      { name: 'Burp Suite', evidence: 'HTTP proxy workflow for web app review — declared exploration' },
      { name: 'ngrok', evidence: 'Local tunneling for dev and integration tests' },
    ],
  },
]