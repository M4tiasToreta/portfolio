// A role has either `points` (flat list) or `groups` (titled lists, as in the CV).
export const experience = [
  {
    role: 'Software Engineer',
    team: 'Core AI team',
    org: 'Wiley · Hoboken, NJ (USA) · Remote with teams in Minneapolis & Texas',
    period: 'Nov 2024 – Present',
    current: true,
    groups: [
      {
        title: 'Enterprise AI harness',
        points: [
          'Build the AI core of a new enterprise AI product: multi-model orchestration, context management, prompt construction and instruction modeling, integrated with production systems and real user data.',
          'Helped drive the product to 30% adoption among its target users, with strongly positive feedback.',
          "Improved response accuracy and usefulness with the team by iterating on context, instructions and retrieval, and by curating the agent's toolset to each use case.",
          "Designed the product's token flow on AWS Bedrock, from saving to counting and auditing LLM token usage, with data privacy and cost as first-class concerns.",
        ],
      },
      {
        title: 'AI-native SDLC',
        points: [
          'Built an end-to-end AI harness for the SDLC covering refinement, development, testing and code review, using Claude Code and GitHub Copilot, adopted by ~80% of the team. I demo it, and tools that feed dynamic data to the LLM, to leadership.',
        ],
      },
      {
        title: 'Platform & backend',
        points: [
          'Took part in the architectural decisions for a new product, designing its event-driven microservices on Apache Kafka in C# (.NET) and Python.',
          'Modernize legacy systems with the strangler pattern, replacing them step by step.',
          'Model SQL and NoSQL (MongoDB) data at scale; CI/CD, Docker, Kubernetes.',
        ],
      },
    ],
    stack: ['LLMs', 'MCP', 'RAG', 'AWS Bedrock', 'Claude Code', 'GitHub Copilot', 'C# / .NET', 'Python', 'Kafka', 'MongoDB', 'Kubernetes'],
  },
  {
    role: 'Software Engineer (Mid-level)',
    org: 'Embarca',
    period: 'Feb 2024 – Nov 2024',
    points: [
      'Cut latency of large customer-facing searches by ~90%; worked on an AI dynamic pricing engine that lifted net profit by 20%+.',
      'Redesigned the end of the purchase funnel, previously losing ~7% of purchases to bugs, as a serverless flow on AWS Lambda & Step Functions serving 1M users and 20k+ purchases/day with zero downtime.',
      'Designed and shipped the B2B admin platform from scratch in 2 weeks; built event-driven services on both SQL and NoSQL (PostgreSQL, Elasticsearch).',
      'Owned my services end to end, including CI/CD and on-call; mentored new engineers and aligned deliveries with B2B partners.',
    ],
    stack: ['Rails', 'Python', 'AWS Lambda', 'Step Functions', 'PostgreSQL', 'Elasticsearch'],
  },
  {
    role: 'Software Developer',
    org: 'Embarca',
    period: 'Sep 2022 – Feb 2024',
    points: ['Product features in Ruby on Rails with RSpec/Capybara tests; CI/CD, deploy and operations on Heroku and AWS.'],
    stack: ['Rails', 'RSpec', 'Heroku', 'AWS'],
  },
  {
    role: 'Data Analyst',
    org: 'Embarca',
    period: 'Apr 2022 – Aug 2022',
    points: ['BI dashboards and analysis with Python, pandas, SQL and S3; CI/CD.'],
    stack: ['pandas', 'SQL', 'S3'],
  },
  {
    role: 'Data Science Intern',
    org: 'ARCA Mobility as a Service',
    period: 'Jan 2022 – Mar 2022',
    points: ['Machine learning prototypes with NumPy and scikit-learn.'],
    stack: ['NumPy', 'scikit-learn'],
  },
  {
    role: 'Researcher, Biomedical Engineering',
    org: 'PUCPR research lab · Part-time, volunteer',
    period: 'Mar 2019 – Dec 2020',
    points: ['Developed C++ software and electronics for mechatronic prostheses; the research won 2 science fairs.'],
    stack: ['C++', 'Electronics', 'Mechatronics'],
  },
]

export const education = {
  title: 'B.Eng. Electrical Engineering',
  org: 'UTFPR, Universidade Tecnológica Federal do Paraná',
  note: 'Final stage',
}

export const certifications = [
  {
    issuer: 'Anthropic, Claude Academy',
    date: 'Dec 2026',
    items: ['Deploying Claude Enterprise with Confidence', 'Building Effective Human-Agent Teams', 'AI Fluency: Framework & Foundations'],
  },
  { issuer: 'HackerRank', date: '2023', items: ['SQL (Advanced)'] },
]

export const languages = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Italian', level: 'Intermediate' },
  { name: 'French', level: 'Intermediate' },
]
