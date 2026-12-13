export const NAV = [
  { label: 'Platform', href: '#platform' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'FAQ', href: '#faq' },
]

export const SLIDES = [
  {
    tag: 'Build',
    title: ['Build AI', 'faster than your roadmap.'],
    text: 'Go from idea to a working agent in days. Prompts, tools, retrieval and evals are wired together from the first sprint, so you ship something real early.',
    art: 'build',
  },
  {
    tag: 'Deploy',
    title: ['Deploy agents to a', 'global network.'],
    text: 'Run close to your users on edge infrastructure in many regions, with autoscaling, zero-downtime releases and isolation per tenant.',
    art: 'deploy',
  },
  {
    tag: 'Persist',
    title: ['Keep agent state', 'for hours or days.'],
    text: 'Durable memory and checkpointed workflows let agents wait for approvals, retry failed steps and resume exactly where they stopped.',
    art: 'persist',
  },
  {
    tag: 'Control',
    title: ['Track and control', 'model cost and performance.'],
    text: 'Every call is traced and metered. Set budgets per agent, route to the right model, and catch latency or quality drift before users do.',
    art: 'control',
  },
]

export const CAPABILITIES = [
  { n: '01', title: 'Custom AI agents', text: 'Task-focused agents that plan, use tools and APIs, and hand off to people when it matters.', icon: 'agent' },
  { n: '02', title: 'Workflow automation', text: 'Replace manual, repetitive steps across email, CRM, ERP and internal tools with reliable pipelines.', icon: 'flow' },
  { n: '03', title: 'Multi-agent orchestration', text: 'Specialist agents that cooperate through shared state, queues and clear contracts.', icon: 'multi' },
  { n: '04', title: 'RAG & knowledge assistants', text: 'Answers grounded in your documents, databases and wikis, with sources cited.', icon: 'doc' },
  { n: '05', title: 'Durable agent state', text: 'Long-running workflows with memory, checkpoints, schedules and human-in-the-loop approvals.', icon: 'clock' },
  { n: '06', title: 'LLM observability & FinOps', text: 'Traces, evals, cost dashboards, budgets and smart model routing in one place.', icon: 'chart' },
  { n: '07', title: 'Voice & chat agents', text: 'Support and sales agents for web, WhatsApp and phone that speak your brand language.', icon: 'chat' },
]

export const WHY = [
  { n: '01', title: 'Production first', text: 'We design for failure: retries, timeouts, guardrails and fallbacks are part of version one.' },
  { n: '02', title: 'Model-agnostic', text: 'Use the best model for each step and switch providers without rewriting your product.' },
  { n: '03', title: 'Costs you can predict', text: 'Budgets, caching and routing keep spend flat as usage grows.' },
  { n: '04', title: 'Secure by default', text: 'Least-privilege tools, audit logs, PII redaction and data that stays in your region.' },
]

export const INDUSTRIES = ['FinTech', 'Healthcare', 'Education', 'Retail & eCommerce', 'Logistics', 'Manufacturing', 'Real Estate', 'SaaS', 'Legal', 'Customer Support']

export const PROCESS = [
  { n: '01', title: 'Discover', text: 'Map the workflow, the data and where an agent saves the most time.' },
  { n: '02', title: 'Design', text: 'Define tools, guardrails, success metrics and the human checkpoints.' },
  { n: '03', title: 'Prototype', text: 'A working agent on real data within the first sprint.' },
  { n: '04', title: 'Evaluate', text: 'Automated evals on quality, safety, latency and cost per task.' },
  { n: '05', title: 'Deploy', text: 'Roll out globally behind feature flags with full tracing.' },
  { n: '06', title: 'Operate', text: 'Monitor, tune prompts and models, and keep costs under budget.' },
]

export const USE_CASES = [
  { label: 'Original concept', cat: 'Support automation', title: 'A support agent that resolves tickets end to end', stat: '68%', statLabel: 'tickets resolved without a person' },
  { label: 'Original concept', cat: 'Finance operations', title: 'Invoice agent that reads, matches and books for days', stat: '4 days', statLabel: 'longest workflow kept in durable state' },
  { label: 'Original concept', cat: 'Sales & research', title: 'A research swarm that writes account briefs overnight', stat: '−42%', statLabel: 'model spend after smart routing' },
]

export const FAQ = [
  { q: 'What is an AI agent?', a: 'An AI agent is software that uses a language model to plan, call tools and APIs, and complete multi-step tasks on its own, with guardrails and human approval where needed.' },
  { q: 'How long can an agent keep its state?', a: 'Our agents persist state durably, so a workflow can pause and resume over hours or days, survive restarts, and wait for human input.' },
  { q: 'How do you control model costs?', a: 'Every model call is metered and traced. We set budgets per agent, cache repeated work, route simple tasks to smaller models, and alert on spend or latency spikes.' },
  { q: 'Which models and tools do you work with?', a: 'We are model-agnostic. We pick the right model for each step and connect agents to your existing stack through APIs, webhooks and MCP servers.' },
]
