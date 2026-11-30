// Data for the interactive widgets. Every "used at" line paraphrases the resume in profile.ts.
// Skills with no specific resume line get `usedAt: null` and show a generic note instead.

export const skillUsage: Record<string, { usedAt: string; detail: string } | null> = {
  Java: { usedAt: 'Ant International', detail: 'Cancel-payment API for a P0 acquiring system; unit tests across 8 APIs' },
  Python: { usedAt: 'agentkit', detail: 'From-scratch agent runtime with state graphs and hybrid RAG' },
  SQL: { usedAt: 'Binance', detail: 'Tagging UIDs, addresses and emails by querying StarRocks' },
  JavaScript: null,
  'Spring Boot': null,
  'Dubbo / RPC': { usedAt: 'Binance · Ant International', detail: 'Mapped HTTP and Dubbo traffic with eBPF; 20+ microservices over RPC at Ant' },
  Microservices: { usedAt: 'Ant International · Binance', detail: 'P0 acquiring system of 20+ microservices; vendor-integration microservice' },
  'REST APIs': { usedAt: 'Binance', detail: 'Authentication added to 7 APIs; data download across 6 APIs' },
  'AWS Lambda': { usedAt: 'Binance', detail: 'Vendor service so Lambda functions never call third parties directly' },
  PyTorch: null,
  XGBoost: { usedAt: 'Setel Ventures', detail: 'CLV pipeline that improved transaction-target prediction by 10%' },
  'LLM agents': { usedAt: 'Binance · agentkit', detail: 'Tool-using agents for investigators; monitoring agents for 4 teams' },
  SFT: { usedAt: 'YTL AI Labs', detail: 'Domain-specific SFT data with Zhipu AI engineers' },
  RLHF: { usedAt: 'YTL AI Labs', detail: 'Domain-specific RLHF training data with Zhipu AI engineers' },
  NebulaGraph: { usedAt: 'Binance', detail: 'Knowledge graph of entity relations extracted by LLM agents' },
  StarRocks: { usedAt: 'Binance', detail: 'Entity tagging queries for investigators' },
  Grafana: { usedAt: 'Binance', detail: 'Monitoring agents read Grafana and send a 3-point anomaly summary' },
  eBPF: { usedAt: 'Binance', detail: 'Mapped 40 internal risk services and 15 external services' },
  Git: null,
  'Vue.js': null,
};

export const prompts: { q: string; keys: string[]; a: string }[] = [
  {
    q: 'Tell me about Binance',
    keys: ['binance'],
    a: 'Since Sep 2025 Jia Xin has been a Backend Engineer Intern on AI agents at Binance. Highlights: full-stack features for an investigation graph platform used by 2,000+ staff, Risk ML integrations that cut investigation time from days to hours, LLM agents that build a NebulaGraph knowledge graph, and a map of 55 services from eBPF traffic.',
  },
  {
    q: 'Tell me about Binance monitoring agents',
    keys: ['monitor', 'grafana', 'alert'],
    a: 'Agent skills that read alert dashboards and Grafana, then send a 3-point anomaly summary. Daily alert triage for 4 business teams went from 10+ minutes to a few minutes.',
  },
  {
    q: 'What did you build at Ant International?',
    keys: ['ant', 'antom', 'payment', 'java'],
    a: 'At Ant International (Antom), Jia Xin designed a cancel-payment API for a P0 acquiring system of 20+ microservices over RPC. It rejects cancels that arrive before their payment, so clients can retry safely. Test coverage went from under 5% to 90% across 8 APIs.',
  },
  {
    q: 'What research have you done?',
    keys: ['research', 'paper', 'arxiv', 'ncku', 'myculture', 'ytl'],
    a: 'Co-author of MyCulture (arXiv:2508.05429), a cultural knowledge benchmark for LLMs in Malaysian low-resource languages, built at YTL AI Labs. Also ML pipelines for 3D cell tracking on microscopy data as a research intern at NCKU in Tainan.',
  },
  {
    q: 'Why should we hire you?',
    keys: ['hire', 'why', 'strength'],
    a: 'By the numbers: features used by 2,000+ staff, investigation time cut from days to hours, test coverage from under 5% to 90% across 8 payment APIs, and CGPA 3.79 at Universiti Malaya. Graduating July 2027 and open to new-grad roles. Meow.',
  },
];

export const fallbackAnswer =
  'Cachey only knows what is on the resume. Try one of the suggested prompts, or ask about Binance, Ant, research or hiring.';
