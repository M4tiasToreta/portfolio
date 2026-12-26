/*
  To add a project, copy one object and edit it. Fields:
    title, summary      required
    category            one of the keys in `categories` below
    year, status        short labels ("2025", "In progress", "Experiment"...)
    stack               array of short tags
    links               optional { repo, demo }
    featured            true = wide card at the top
*/

export const categories = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI' },
  { key: 'ee', label: 'Electrical + AI' },
  { key: 'ml', label: 'ML & Data' },
  { key: 'software', label: 'Software' },
]

export const projects = [
  {
    title: 'Enterprise AI harness',
    category: 'ai',
    featured: true,
    year: '2024 – now',
    status: 'At Wiley',
    summary:
      'The AI core of an enterprise AI product: multi-model orchestration, context and instruction engineering, a curated toolset per use case, and an audited token flow on AWS Bedrock, integrated with production systems and real user data. Reached 30% adoption among target users with strongly positive feedback.',
    highlights: ['Multi-model orchestration', 'Accuracy & tool curation', 'Privacy, token & cost by design'],
    stack: ['LLMs', 'Agents', 'MCP', 'RAG', 'AWS Bedrock', 'C# / .NET', 'Python', 'Kafka'],
  },
  {
    title: 'AI-native SDLC harnesses',
    category: 'ai',
    year: 'Ongoing',
    status: 'Personal + work',
    summary:
      'Agentic workflows that take a ticket end to end: refine the backlog item, implement, generate tests and review the change, leaving the developer in control of every step. The one I built at work is used by ~80% of my team.',
    stack: ['Claude Code', 'GitHub Copilot', 'Coding agents', 'AI code review', 'Test generation'],
  },
  {
    title: 'PDF RAG MCP server',
    category: 'ee',
    year: '2026',
    status: 'In daily use',
    summary:
      'An MCP server that indexes technical PDFs and answers with cited passages. I use it to search Brazilian electrical standards (NBR 5419, COPEL NTC) while designing building installations.',
    stack: ['MCP', 'RAG', 'Embeddings', 'Semantic search'],
  },
  {
    title: 'AI-assisted electrical design',
    category: 'ee',
    year: '2026',
    status: 'Experiment',
    summary:
      'Connecting an AI agent to AutoCAD through MCP, grounded on the standards RAG server, to speed up demand calculation, conductor sizing and lightning protection work on building projects.',
    stack: ['MCP', 'AutoCAD', 'Agents', 'Power systems'],
  },
  {
    title: 'Random Forest from scratch',
    category: 'ml',
    year: '2025',
    status: 'Open source',
    summary:
      'A binary-classification Random Forest written by hand in C/C++, without ML libraries, built with a friend to understand the algorithm all the way down.',
    stack: ['C / C++', 'Decision trees', 'Bagging'],
    links: { repo: 'https://github.com/M4tiasToreta/random-forest-from-scratch' },
  },
  {
    title: 'ML classification competition',
    category: 'ml',
    year: '2022',
    status: 'Open source',
    summary:
      'End-to-end tabular classification: mean-encoding preprocessing, Random Forest, Logistic Regression and XGBoost compared, plus feature-importance analysis.',
    stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost'],
    links: { repo: 'https://github.com/M4tiasToreta/ProjectMLclassification' },
  },
  {
    title: 'Multilingual CV pipeline',
    category: 'software',
    year: '2026',
    status: 'Tooling',
    summary:
      'One HTML/CSS source rendered to pixel-perfect one-page PDFs in 8 languages, with an auto-fit loop that tunes type size until every translation fits.',
    stack: ['Python', 'HTML / CSS', 'Headless Chromium'],
  },
  {
    title: 'Myst',
    category: 'software',
    year: '2024',
    status: 'Open source',
    summary: 'A Ruby on Rails application with a fully Dockerized development setup and its own test suite.',
    stack: ['Ruby on Rails', 'Docker Compose', 'RSpec'],
    links: { repo: 'https://github.com/M4tiasToreta/myst' },
  },
  {
    title: 'Tetris in Pygame',
    category: 'software',
    year: '2025',
    status: 'In progress',
    summary: 'A classic Tetris clone, built for fun, with a 1v1 competitive mode on the roadmap.',
    stack: ['Python', 'Pygame'],
    links: { repo: 'https://github.com/M4tiasToreta/tetris' },
  },
]
