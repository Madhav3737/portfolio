export type ProjectStatus = 'Working prototype' | 'Completed student project' | 'Team academic project'

export type Project = {
  id: string
  index: string
  title: string
  kicker: string
  summary: string
  problem: string
  contribution: string
  stack: string[]
  architecture: string[]
  decisions: string[]
  challenges: string[]
  status: ProjectStatus
  github?: string
  demo?: string
  note?: string
}

export const projects: Project[] = [
  {
    id: 'nutrimind',
    index: '01',
    title: 'NutriMind AI',
    kicker: 'RAG diet-planning assistant',
    summary:
      'A full-stack assistant that builds daily meal plans for elderly users from health constraints, preferences, and meal logs, then grounds generation in retrieved nutrition notes.',
    problem:
      'Static diet plans ignore overlapping conditions, skipped meals, and the practical limits of how elderly users actually eat. A useful assistant has to retrieve relevant guidance, apply safety rules, and keep working when a model API is unavailable.',
    contribution:
      'Solo summer internship project. I designed and implemented the React/TypeScript client, FastAPI backend, JWT auth, RAG pipeline, recommendation logic, tracking dashboard, and Docker Compose setup.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'FastAPI',
      'PostgreSQL',
      'FAISS',
      'Sentence Transformers',
      'Docker',
    ],
    architecture: [
      'Intake wizard and dashboard collect profile, conditions, allergies, and preferences.',
      'FastAPI services handle auth, planning, tracking, and chat.',
      'Guideline documents are chunked, embedded, and retrieved from a FAISS index, with a NumPy fallback.',
      'GPT-4o can generate a plan when configured; otherwise a local rules engine produces a structured plan.',
    ],
    decisions: [
      'Keep retrieval local so recommendations can cite curated notes instead of relying only on model memory.',
      'Add a deterministic fallback so the planner still returns a usable day plan without an API key.',
      'Separate clinical constraints from conversational generation so unsafe suggestions can be filtered.',
    ],
    challenges: [
      'Healthcare advice has to stay cautious: this is a student prototype, not a clinical device.',
      'Optional embedding and model dependencies required fallback paths for local development.',
    ],
    status: 'Working prototype',
    github: 'https://github.com/Madhav3737/personalised-diet-planner-elderly-NutrimindAI',
  },
  {
    id: 'cityclean',
    index: '02',
    title: 'City Cleanliness Assessment System',
    kicker: 'Team mini-project · ML and computer vision',
    summary:
      'A civic reporting prototype where uploaded street images are scored by a YOLO service and reviewed on a map and admin dashboard.',
    problem:
      'Cleanliness issues are easier to act on when a photo, a location, and a consistent severity signal arrive together. The team built a reporting flow around that idea.',
    contribution:
      'Team of four. My documented role was ML and CV engineer: dataset work, YOLO training, OpenCV preprocessing, and the FastAPI prediction API. Teammates led backend, frontend, and testing.',
    stack: ['Python', 'FastAPI', 'YOLO', 'OpenCV', 'React', 'Node.js', 'Express', 'MongoDB'],
    architecture: [
      'React client collects a report and location.',
      'Express API stores reports in MongoDB and keeps images in Cloudinary.',
      'A FastAPI YOLO service returns detections, an annotated image, and a cleanliness score derived from coverage, spread, and confidence.',
    ],
    decisions: [
      'Serve the detector as its own API so the Node backend can call it independently of the UI.',
      'Turn raw detections into a score and severity band so a map can rank reports, not just display boxes.',
    ],
    challenges: [
      'Street images vary in lighting, clutter, and framing.',
      'The academic report and the current codebase are not identical; the portfolio follows the implemented system.',
    ],
    status: 'Team academic project',
    github: 'https://github.com/AmanHemad/City-Cleanliness-Assessment-System',
    demo: 'https://smart-city-clean.vercel.app/',
    note: 'Team repository. I am not the sole author of the full stack. The live site is up, but the README states the YOLO service is not on that cloud deploy and a fallback score is used instead.',
  },
  {
    id: 'spam',
    index: '03',
    title: 'SMS Spam Detector',
    kicker: 'Classical NLP web app',
    summary:
      'A Flask app that cleans an SMS, vectorizes it, and classifies it as ham or spam using a three-model vote.',
    problem:
      'Short messages are noisy. The project asked whether a compact NLP pipeline could still make a useful ham/spam decision and show that decision in a simple interface.',
    contribution:
      'Personal project. I trained the models, built the preprocessing pipeline, pickled the artifacts, and shipped the Flask interface with a user-feedback loop.',
    stack: ['Python', 'Flask', 'NLTK', 'scikit-learn', 'TF-IDF'],
    architecture: [
      'Text is lowercased, stripped of punctuation, tokenized, POS-tagged, and lemmatized.',
      'A TF-IDF vectorizer feeds Multinomial Naive Bayes, Random Forest, and SVC models.',
      'The Flask UI returns the majority vote and can record whether the user agreed with the prediction.',
    ],
    decisions: [
      'Use an ensemble vote instead of a single classifier so disagreements stay visible during development.',
      'Keep the serving path small: load pickles, preprocess, predict, render.',
    ],
    challenges: [
      'This is a student classifier trained on public SMS corpora, not a production moderation system.',
      'The training notebook does not keep a clean held-out evaluation, so I do not publish accuracy claims.',
    ],
    status: 'Completed student project',
    github: 'https://github.com/Madhav3737/SMS_Spam_detector',
  },
]

export const teamNote = {
  title: 'AQVH 2025 · Bloch Busters',
  body: 'I was a member of team Bloch Busters for the Amaravati Quantum Valley Hackathon problem on a BB84 quantum key distribution simulator. The public team repository is a React visualizer with a Qiskit and FastAPI backend. This stays a linked team hackathon note, not a sole-author case study.',
  github: 'https://github.com/AmanHemad/BB84-simulaition',
  demo: 'https://bb84-qkd-simulation-blochbusters.vercel.app/',
}
