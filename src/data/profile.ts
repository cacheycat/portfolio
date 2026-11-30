// All content comes from the resume. Edit this file to update the site.

export const profile = {
  name: 'Jia Xin Low',
  role: 'Backend & AI Agents Engineer',
  intro:
    'Computer Science (AI) student at Universiti Malaya, building backend systems and LLM agents for risk and payments. Currently a Backend Engineer Intern on AI agents at Binance.',
  availability: 'Graduating July 2027 · open to new-grad roles',
  email: 'lowjiaxin10@gmail.com',
  github: 'https://github.com/cacheycat',
  linkedin: 'https://www.linkedin.com/in/jia-xin-low-11a4941aa',
  resume: '/JiaXinLow_Resume.pdf',
};

export const stats = [
  { value: '2,000+', label: 'staff use the investigation platform I ship features for' },
  { value: 'Days → hours', label: 'risk investigation time after ML model integration' },
  { value: '55', label: 'services mapped with eBPF traffic collection' },
  { value: '<5% → 90%', label: 'test coverage across 8 payment APIs' },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  sector: string;
  tags: string[];
  points: { title?: string; text: string }[];
};

export const experience: Job[] = [
  {
    company: 'Binance',
    sector: 'Crypto exchange',
    role: 'Backend Engineer Intern, Agent (Binance Accelerator Program)',
    period: 'Sep 2025 – Present',
    location: 'Remote',
    tags: ['LLM agents', 'Knowledge graphs', 'Risk', 'Security', 'eBPF'],
    points: [
      {
        title: 'Investigation platform',
        text: 'Shipped full-stack features for an internal investigation graph platform used by 2,000+ staff across Compliance, Customer Support, KYC and Risk, including AI-generated JSON layout rules for graph colouring, highlighting and pruning, and collaborative notes with role-based access control.',
      },
      {
        title: 'Risk AI integration',
        text: 'Cut risk investigation time from days to hours by integrating the Risk Data Science team’s ML models: an AI risk bot that scores analysis reports, an analyst workflow for any entity, and a daily graph-pruning job that narrows graphs to high-risk clusters.',
      },
      {
        title: 'LLM agents',
        text: 'Built tool-using agents for investigators, extracting entity relations from reports into a NebulaGraph knowledge graph and tagging UIDs, addresses and emails by querying StarRocks.',
      },
      {
        title: 'Vendor integration',
        text: 'Put external risk vendors behind one access-controlled microservice so AWS Lambda functions never call third parties directly; added deduplication to automated fraud-recovery case creation.',
      },
      {
        title: 'Architecture map',
        text: 'Mapped call dependencies across 40 internal risk services and 15 external services by collecting HTTP and Dubbo traffic with eBPF, rendered as AI-generated diagrams.',
      },
      {
        title: 'Monitoring agents',
        text: 'Cut daily alert triage from 10+ minutes to a few minutes for 4 business teams with agent skills that read alert dashboards and Grafana and send a 3-point anomaly summary.',
      },
      {
        title: 'Security',
        text: 'Led remediation for internal LLM services across three audits, closing prompt-injection paths and adding authentication to 7 APIs; shipped data download across 6 APIs with a 10,000-row cap agreed with Security.',
      },
    ],
  },
  {
    company: 'National Cheng Kung University (NCKU)',
    sector: 'University research',
    role: 'Research Intern, TEEP Program',
    period: 'Dec 2025 – Mar 2026',
    location: 'Tainan, Taiwan',
    tags: ['ML pipelines', '3D microscopy', 'Research'],
    points: [
      { text: 'Built ML pipelines for 3D cell tracking and morphological analysis on high-dimensional spatio-temporal 3D microscopy data; evaluated and tuned the predictive models.' },
      { text: 'Designed validation protocols linking model performance to biological constraints; wrote the methodology and results for a manuscript in preparation.' },
    ],
  },
  {
    company: 'YTL AI Labs',
    sector: 'AI lab',
    role: 'LLM Intern',
    period: 'Apr 2025 – Jun 2025',
    location: 'Kuala Lumpur, Malaysia',
    tags: ['LLM evaluation', 'SFT', 'RLHF'],
    points: [
      { text: 'Co-authored arXiv:2508.05429 by building a cultural knowledge benchmark for LLMs in Malaysian low-resource languages and designing its evaluation methodology.' },
      { text: 'Prepared domain-specific SFT and RLHF training data in collaboration with Zhipu AI engineers.' },
    ],
  },
  {
    company: 'Setel Ventures',
    sector: 'E-wallet',
    role: 'AI & Data Analytics Intern',
    period: 'Dec 2024 – Mar 2025',
    location: 'Kuala Lumpur, Malaysia',
    tags: ['XGBoost', 'Segmentation'],
    points: [
      { text: 'Replaced a legacy statistical customer-lifetime-value model with an XGBoost pipeline, improving transaction-target prediction accuracy by 10%; designed user tagging and segmentation for a planned recommendation system.' },
    ],
  },
  {
    company: 'Ant International (Antom)',
    sector: 'Payments',
    role: 'Backend Engineer Intern',
    period: 'Jul 2024 – Oct 2024',
    location: 'Kuala Lumpur, Malaysia',
    tags: ['Java', 'Payments', 'Microservices'],
    points: [
      {
        title: 'Cancel-payment API',
        text: 'Designed a cancel-payment API for a P0 acquiring system (the first service behind the gateway, spanning 20+ microservices over RPC), rejecting cancels that arrive before their payment so clients can retry safely.',
      },
      {
        title: 'Test coverage',
        text: 'Raised test coverage from under 5% to 90% across 8 APIs with data-driven unit tests (YAML/CSV), working with QA and system owners.',
      },
    ],
  },
];

export const projects = [
  {
    name: 'agentkit',
    url: 'https://github.com/cacheycat/agentkit',
    lang: 'Python',
    text: 'A from-scratch agent runtime with state graphs, event-sourced runs, learned-utility memory and hybrid RAG, with tests and CI. Reused as the base for three further agent projects.',
  },
];

export const moreRepos = [
  { name: 'holdout', url: 'https://github.com/cacheycat/holdout' },
  { name: 'casefile', url: 'https://github.com/cacheycat/casefile' },
  { name: 'undertow', url: 'https://github.com/cacheycat/undertow' },
];

export const publication = {
  title: 'MyCulture: Exploring Malaysia’s Diverse Culture under Low-Resource Language Constraints',
  venue: 'arXiv:2508.05429, 2025 · Co-author',
  url: 'https://arxiv.org/abs/2508.05429',
};

export const education = {
  school: 'Universiti Malaya',
  note: 'QS World University Rankings #56 (2027)',
  degree: 'Bachelor of Computer Science (Artificial Intelligence)',
  period: 'Oct 2023 – Jul 2027 (expected)',
  gpa: 'CGPA 3.79 / 4.00',
};

export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'SQL', 'JavaScript'] },
  { group: 'Backend', items: ['Spring Boot', 'Dubbo / RPC', 'Microservices', 'REST APIs', 'AWS Lambda'] },
  { group: 'AI / ML', items: ['PyTorch', 'XGBoost', 'LLM agents', 'SFT', 'RLHF'] },
  { group: 'Data & Tools', items: ['NebulaGraph', 'StarRocks', 'Grafana', 'eBPF', 'Git', 'Vue.js'] },
];
