// ---------------------------------------------------------------------------
// This is the file that drives the whole site's content.
// A few placeholders below (GitHub repo links, LinkedIn URL) couldn't be
// pulled from the resume — search for "TODO" and swap in the real ones.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Aashmin Rawal',
  title: 'Computer Science Engineering Student',
  intro:
    "B.Tech CSE student exploring Python, machine learning, and full-stack development through hands-on projects — from ML-based classifiers to Flask apps and multilingual chatbots.",
  location: 'Dehradun, Uttarakhand',
  email: 'aashminrawal20@gmail.com',
  phone: '+91 95095 90020',
  avatar: '/profile-photo.jpg',
  resumeUrl: '/resume.pdf', // drop your resume PDF into /public and update this path
  social: {
    github: 'https://github.com/aashmin20',
    linkedin: 'https://www.linkedin.com/in/aashmin-rawal-9b0b3b341',
  },
}

export const about = {
  summary:
    "I'm a first-year Computer Science Engineering student who likes building things end-to-end — from data structures and databases to machine learning models and the interfaces around them. Recent projects span a Flask-based medicine recommender, an NLP fake news classifier, and a multilingual chatbot for university queries.",
  education: [
    {
      school: 'B.Tech in Computer Science Engineering',
      institution: 'University of Petroleum & Energy Studies (UPES), Dehradun',
      years: '2024 — present',
      detail: 'First-Year CGPA: 8.4/10',
    },
    {
      school: 'Class XII (CBSE)',
      institution: 'Floradales Public School, Sri Ganganagar, Rajasthan',
      years: '2024',
      detail: '85%',
    },
    {
      school: 'Class X (CBSE)',
      institution: 'Good Shepherd Public School, Sri Ganganagar, Rajasthan',
      years: '2022',
      detail: '94.4%',
    },
  ],
  experience: {
    role: 'Social Internship — Jubin Spastic Home & Charitable Trust',
    years: 'June 2025 — July 2025',
    detail:
      'Assisted in educational and engagement activities for specially-abled children, supporting interactive learning sessions and recreational programs.',
  },
  objective:
    'Looking for opportunities to apply and grow my skills in software development, data analysis, and machine learning on real-world problems.',
  certifications: [
    'Data Structures & Algorithms Certification — Emulation Software Technologies',
    'Data Structures & Algorithms Course Certification — Udemy',
    'Python Certification — Emulation Software Technologies',
    'Data Science Course — IIT Roorkee & Teachnook (Dec 2024 – Jan 2025)',
    'C/C++ Certification — Emulation Software Technologies',
    'Flask Development Workshop — ACM',
    'Smart India Hackathon (SIH) Participation Certificate',
    'Certificate of Appreciation — Jubin Spastic Home & Charitable Trust',
  ],
}

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'C/C++', 'Java', 'SQL'],
  },
  {
    category: 'Frameworks & Tools',
    items: ['Flask', 'Git', 'GitHub', 'HTML/CSS', 'Figma', 'MS Excel', 'Linux', 'Canva'],
  },
  {
    category: 'Libraries',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
  },
  {
    category: 'Core Concepts',
    items: ['Data Structures & Algorithms', 'DBMS', 'OOPs', 'Data Analysis', 'Machine Learning', 'NLP'],
  },
]

// demoType maps a project to an interactive widget rendered in Projects.jsx:
// 'budget'   -> live Budget Tracker demo (from your Personal Budget Tracker CLI)
// 'chatbot'  -> live multilingual FAQ chatbot demo (from your chatbot dataset)
// null       -> no in-browser demo, just the description + links
export const projects = [
  {
    id: 'f3a1c9e',
    name: 'Personal Budget Tracker',
    description:
      'A Python expense-management app that tracks income, expenses, and savings through a menu-driven interface, with structured file handling and category-wise spending summaries.',
    tech: ['Python', 'File Handling'],
    github: 'https://github.com/aashmin20/personal-budget-tracker', // TODO: confirm this is the real repo name
    demo: '',
    demoType: 'budget',
  },
  {
    id: '7d4e2b8',
    name: 'Multilingual University Chatbot',
    description:
      'A chatbot prototype that answers common academic queries — fee deadlines, enrollment documents, ID cards, course materials — in English, Hindi, Garhwali, Punjabi, and Telugu.',
    tech: ['JavaScript', 'Python', 'Streamlit', 'NLP'],
    github: 'https://github.com/aashmin20/multilingual-university-chatbot', // TODO: confirm this is the real repo name
    demo: '',
    demoType: 'chatbot',
  },
  {
    id: 'a09b6f1',
    name: 'Smart Medicine Recommendation System',
    description:
      'A symptom-based medicine recommendation platform built with Python, Flask, and SQL, backed by a structured database of medicine salts, brand names, pricing, and generic alternatives, aimed at affordable healthcare.',
    tech: ['Python', 'Flask', 'SQL'],
    github: 'https://github.com/aashmin20/smart-medicine-recommender', // TODO: confirm this is the real repo name
    demo: '',
    demoType: null,
  },
  {
    id: 'c58d3a7',
    name: 'Fake News Detection System',
    description:
      'An ML-based classifier that separates real from fake news articles using NLP text preprocessing and TF-IDF vectorization, paired with accessible UI wireframes in Figma.',
    tech: ['Python', 'NLP', 'TF-IDF', 'Figma'],
    github: 'https://github.com/aashmin20/fake-news-detection', // TODO: confirm this is the real repo name
    demo: '',
    demoType: null,
  },
]

export const navLinks = [
  { id: 'home', label: 'Home.jsx' },
  { id: 'about', label: 'About.jsx' },
  { id: 'skills', label: 'Skills.jsx' },
  { id: 'projects', label: 'Projects.jsx' },
  { id: 'contact', label: 'Contact.jsx' },
]
