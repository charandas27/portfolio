export const profile = {
  name: 'Muppidi Charandas',
  role: 'Systems Engineer at Infosys',
  tagline: 'Full-stack and AI developer',
  summary:
    'I build reliable web applications end to end, from clean, accessible interfaces to the APIs and data layers behind them, and I bring AI into products where it genuinely helps people get work done.',
  github: 'https://github.com/charandas27',
  githubHandle: 'charandas27',
  email: '',
  location: 'India',
}

export const about = [
  'I work as a Systems Engineer at Infosys, where I build and maintain enterprise software and learn what it takes to ship code that teams depend on every day.',
  'Outside of that, I build full-stack projects and experiment with large language models: retrieval, tool calling, and the product decisions that make AI features useful instead of gimmicky.',
]

export const experience = [
  {
    company: 'Infosys',
    title: 'Systems Engineer',
    period: 'Present',
    points: [
      'Develop and maintain features for enterprise applications across the frontend and backend.',
      'Collaborate with cross-functional teams on requirements, code reviews, and releases.',
      'Write tests and documentation to keep production systems stable and easy to change.',
    ],
  },
]

export const skills = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Python', 'FastAPI', 'REST APIs', 'SQL'],
  },
  {
    group: 'AI',
    items: ['LLM integration', 'Prompt design', 'RAG', 'Embeddings', 'AI SDK'],
  },
  {
    group: 'Tools',
    items: ['Git & GitHub', 'Docker', 'Vercel', 'Linux', 'Postman'],
  },
]

export const projects = [
  {
    title: 'AI Document Assistant',
    description:
      'Ask questions about your own documents. Files are chunked and embedded, and answers are grounded in the retrieved passages with citations.',
    tags: ['Next.js', 'RAG', 'Embeddings'],
    href: 'https://github.com/charandas27',
  },
  {
    title: 'Task Management App',
    description:
      'A full-stack task board with authentication, drag-and-drop columns, and a REST API backed by a relational database.',
    tags: ['React', 'Node.js', 'SQL'],
    href: 'https://github.com/charandas27',
  },
  {
    title: 'Personal Portfolio',
    description:
      'This site: a fast, accessible portfolio built with Next.js and Tailwind CSS, deployed on Vercel.',
    tags: ['Next.js', 'Tailwind CSS', 'Vercel'],
    href: 'https://github.com/charandas27/portfolio',
  },
]
