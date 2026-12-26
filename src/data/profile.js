// Everything personal lives here, so copy changes never touch components.
export const profile = {
  name: 'Matias Toreta',
  firstName: 'Matias',
  role: 'AI Software Engineer',
  tagline:
    'I build the systems that make LLMs useful in production: multi-model orchestration, agents, MCP & RAG, token and cost control, and AI-native developer workflows.',
  location: 'Curitiba, Brazil · Remote / relocation',
  citizenship: 'Brazilian & Italian (EU) citizen',
  email: 'toretamatias218@gmail.com',
  links: {
    github: 'https://github.com/M4tiasToreta',
    linkedin: 'https://www.linkedin.com/in/matias-toreta-24873b205/',
  },
  cv: [
    { label: 'CV (EN)', href: '/cv/Matias_Toreta_CV_EN.pdf' },
  ],
}

export const stats = [
  { value: '7', label: 'years across research and software engineering' },
  { value: '30%', label: 'adoption of the enterprise AI product I help build' },
  { value: '~80%', label: 'of my team uses the SDLC harness I built' },
  { value: '1M', label: 'users served by a checkout I redesigned' },
]

export const pillars = [
  {
    key: 'software',
    title: 'Software',
    text: 'Event-driven microservices in C#/.NET, Python and Rails, on Kafka, AWS and Kubernetes. I design new systems and modernize legacy ones step by step.',
  },
  {
    key: 'ai',
    title: 'AI',
    text: 'Model orchestration, context engineering, MCP tools, RAG and token control on AWS Bedrock, built for accuracy, privacy and cost in real products.',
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
    items: ['LLM architecture', 'Multi-model orchestration', 'Agents & tool use', 'MCP', 'RAG & embeddings', 'Context engineering', 'Prompt & instruction design', 'Accuracy tuning', 'Token & cost optimization', 'AI data privacy'],
  },
  {
    group: 'AI-native SDLC',
    items: ['SDLC harnesses', 'Refinement agents', 'Coding agents', 'AI test generation', 'AI code review', 'Claude Code', 'GitHub Copilot'],
  },
  {
    group: 'Engineering',
    items: ['C# / .NET', 'Python', 'C++', 'Ruby on Rails', 'Kafka', 'Event-driven', 'Microservices', 'Strangler pattern', 'CI/CD', 'AWS', 'Docker', 'Kubernetes', 'SQL & NoSQL', 'MongoDB', 'PostgreSQL', 'Elasticsearch', 'pandas', 'scikit-learn'],
  },
  {
    group: 'Electrical',
    items: ['Building installations', 'Power systems', 'Automation', 'Electronics', 'Mechatronics', 'Load & demand', 'Lightning protection'],
  },
]
