// Everything personal lives here, so copy changes never touch components.
export const profile = {
  name: 'Matias Toreta',
  firstName: 'Matias',
  role: 'AI Software Engineer',
  tagline:
    'I build the systems that make LLMs useful in production: enterprise AI, agents, MCP & RAG, and AI-native developer workflows.',
  location: 'Curitiba, Brazil · Remote / relocation',
  citizenship: 'Brazilian & Italian (EU) citizen',
  email: 'toretamatias218@gmail.com',
  links: {
    github: 'https://github.com/M4tiasToreta',
    linkedin: 'https://www.linkedin.com/in/matias-toreta-24873b205/',
  },
  cv: [
    { label: 'CV (EN)', href: '/cv/Matias_Toreta_CV_EN.pdf' },
    { label: 'CV (PT)', href: '/cv/Matias_Toreta_CV_PT.pdf' },
  ],
}

export const stats = [
  { value: '5+', label: 'years shipping software' },
  { value: '30%', label: 'adoption of the enterprise AI product I build' },
  { value: '3', label: 'disciplines: software, AI, electrical eng.' },
  { value: '4', label: 'languages: PT, EN, IT, FR' },
]

export const pillars = [
  {
    key: 'software',
    title: 'Software',
    text: 'Five years of backend engineering: event-driven microservices in C#/.NET, Python and Rails, Kafka, AWS, Kubernetes.',
  },
  {
    key: 'ai',
    title: 'AI',
    text: 'Model orchestration, context engineering, MCP tools and RAG, built for accuracy, privacy and cost in real products.',
  },
  {
    key: 'ee',
    title: 'Electrical Eng.',
    text: 'Finishing my degree at UTFPR: power systems, building installations and automation.',
  },
]

export const skills = [
  {
    group: 'AI engineering',
    items: ['LLM architecture', 'Multi-model orchestration', 'Agents & tool use', 'MCP', 'RAG & embeddings', 'Context engineering', 'Prompt & instruction design', 'Accuracy tuning', 'Token & cost optimization'],
  },
  {
    group: 'AI-native SDLC',
    items: ['SDLC harnesses', 'Refinement agents', 'Coding agents', 'AI test generation', 'AI code review'],
  },
  {
    group: 'Engineering',
    items: ['C# / .NET', 'Python', 'Ruby on Rails', 'Kafka', 'Microservices', 'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Elasticsearch'],
  },
  {
    group: 'Electrical',
    items: ['Building installations', 'Power systems', 'Automation', 'Load & demand', 'Lightning protection'],
  },
]
