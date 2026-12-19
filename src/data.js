export const NAV = [
  { label: 'Platform', href: '#platform' },
  { label: 'Services', href: '#capabilities' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Who we serve', href: '#clients' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const ENGAGEMENT = [
  { n: 'A', title: 'AI build project', best: 'A defined agent or automation', text: 'Fixed scope, fixed timeline. We design, build, test and launch one agent or workflow, then hand it over with docs and training.', points: ['Discovery & solution design', 'Build, evals & launch', 'Handover & training'] },
  { n: 'B', title: 'Managed AI operations', best: 'Agents already in production', text: 'We run your agents for you: monitoring, prompt and model tuning, cost control and monthly improvement reports.', points: ['24/7 monitoring & alerts', 'Monthly cost & quality report', 'Ongoing improvements'] },
  { n: 'C', title: 'Dedicated AI team', best: 'A roadmap of AI work', text: 'AI engineers, automation specialists and an architect embedded in your team, full-time or fractional.', points: ['Embedded or fractional', 'Scale up or down monthly', 'Your tools, your rituals'] },
  { n: 'D', title: 'AI strategy & audit', best: 'Knowing where to start', text: 'A short engagement that maps your workflows, finds the highest-ROI automations and estimates cost, effort and payback.', points: ['Workflow & data audit', 'ROI-ranked roadmap', 'Model cost estimate'] },
]

export const INTEGRATIONS = [
  { group: 'Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Meta Llama', 'Mistral', 'Open-source models'] },
  { group: 'Cloud AI', items: ['AWS Bedrock', 'Azure AI Foundry', 'Google Vertex AI', 'Your own servers'] },
  { group: 'Business apps', items: ['Salesforce', 'HubSpot', 'Zoho', 'SAP', 'Shopify', 'Notion', 'Google Workspace', 'Microsoft 365'] },
  { group: 'Channels', items: ['WhatsApp', 'Slack', 'Microsoft Teams', 'Email', 'Web chat', 'Phone & voice'] },
]

export const ROLES = [
  { role: 'Founders & CEOs', text: 'Grow output without growing headcount at the same rate.' },
  { role: 'Operations', text: 'Remove copy-paste work and hand-offs between tools and teams.' },
  { role: 'Finance & CFOs', text: 'Clear cost per task, budgets per agent and a payback you can check.' },
  { role: 'CTOs & engineering', text: 'Clean architecture, observability and no lock-in to one model.' },
  { role: 'Customer support', text: 'Faster answers around the clock, with people for the hard cases.' },
  { role: 'Sales & marketing', text: 'Research, follow-ups and CRM updates done before you ask.' },
]

export const SECURITY = [
  { title: 'Your data stays yours', text: 'Deploy in your cloud or region. Data is never used to train public models.' },
  { title: 'Least-privilege tools', text: 'Agents only get the permissions each task needs, nothing more.' },
  { title: 'Human approval', text: 'Payments, emails to customers and other risky actions wait for a person.' },
  { title: 'Full audit trail', text: 'Every prompt, tool call and decision is logged and searchable.' },
  { title: 'PII redaction', text: 'Personal data is masked before it reaches a model when it is not needed.' },
  { title: 'Compliance-ready', text: 'Built to support your GDPR, HIPAA and SOC 2 programmes.' },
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

export const INDUSTRIES = ['FinTech', 'Banking & Insurance', 'Healthcare', 'Education', 'Retail & eCommerce', 'Logistics', 'Manufacturing', 'Real Estate', 'SaaS', 'Legal', 'Hospitality', 'Public Sector', 'Customer Support']

export const PROCESS = [
  { n: '01', title: 'Discover', text: 'Map the workflow, the data and where an agent saves the most time.' },
  { n: '02', title: 'Design', text: 'Define tools, guardrails, success metrics and the human checkpoints.' },
  { n: '03', title: 'Prototype', text: 'A working agent on real data within the first sprint.' },
  { n: '04', title: 'Evaluate', text: 'Automated evals on quality, safety, latency and cost per task.' },
  { n: '05', title: 'Deploy', text: 'Roll out globally behind feature flags with full tracing.' },
  { n: '06', title: 'Operate', text: 'Monitor, tune prompts and models, and keep costs under budget.' },
]

export const USE_CASES = [
  { label: 'Original concept', service: 'Voice & chat agents', cat: 'Support automation', title: 'A support agent that resolves tickets end to end', stat: '68%', statLabel: 'tickets resolved without a person' },
  { label: 'Original concept', service: 'Workflow automation', cat: 'Finance operations', title: 'Invoice agent that reads, matches and books for days', stat: '4 days', statLabel: 'longest workflow kept in durable state' },
  { label: 'Original concept', service: 'Multi-agent orchestration', cat: 'Sales & research', title: 'A research swarm that writes account briefs overnight', stat: '−42%', statLabel: 'model spend after smart routing' },
]

export const FAQ = [
  { q: 'What is an AI agent?', a: 'An AI agent is software that uses a language model to plan, call tools and APIs, and complete multi-step tasks on its own, with guardrails and human approval where needed.' },
  { q: 'How long can an agent keep its state?', a: 'Our agents persist state durably, so a workflow can pause and resume over hours or days, survive restarts, and wait for human input.' },
  { q: 'How do you control model costs?', a: 'Every model call is metered and traced. We set budgets per agent, cache repeated work, route simple tasks to smaller models, and alert on spend or latency spikes.' },
  { q: 'Do you offer a free consultation?', a: 'Yes. Request a callback and we will do a free 30-minute call to understand your workflow and tell you honestly whether an agent is worth building.' },
  { q: 'How long does it take to build an agent?', a: 'A focused agent or automation usually goes live in 3 to 6 weeks. Larger multi-agent systems are delivered in phases, with something working in the first sprint.' },
  { q: 'How much does an AI agent cost?', a: 'It depends on scope. Starter agents are a fixed price, growth projects are priced per project or monthly, and enterprise work is quoted after a free assessment. Model running costs are estimated up front and capped with budgets.' },
  { q: 'We are a small business. Is AI automation worth it for us?', a: 'Often yes. Small teams feel repetitive work the most. Ready-made agents for leads, bookings, support and invoices can be live in 1 to 2 weeks at a fixed price.' },
  { q: 'Do you support the agent after launch?', a: 'Yes. Every project includes support, and our managed operations plan covers monitoring, fixes, model updates and monthly improvements.' },
  { q: 'Can agencies resell your agents?', a: 'Yes. Our partner programme lets agencies and IT firms offer AI agents under their own brand, with partner pricing and our team building in the background.' },
  { q: 'Do you work with international clients?', a: 'Yes. We work with clients worldwide, remotely, across time zones, and agents can speak and write in many languages.' },
  { q: 'Which models and tools do you work with?', a: 'We are model-agnostic. We pick the right model for each step and connect agents to your existing stack through APIs, webhooks and MCP servers.' },
]

export const SOLUTIONS = [
  { cat: 'Sales', title: 'Lead qualification agent', text: 'Replies to new leads in seconds, asks the right questions, scores them and books meetings in your calendar.' },
  { cat: 'Support', title: 'AI customer support agent', text: 'Answers customers on web chat, WhatsApp and email 24/7 from your help docs, and hands hard cases to a person.' },
  { cat: 'Operations', title: 'Appointment booking agent', text: 'Takes bookings, reschedules and sends reminders for clinics, salons, consultants and service teams.' },
  { cat: 'Finance', title: 'Invoice & document processing', text: 'Reads invoices, receipts, POs and forms, checks them and posts them into your accounting or ERP.' },
  { cat: 'HR', title: 'Recruiting & onboarding agent', text: 'Screens CVs, schedules interviews, answers candidate questions and runs onboarding checklists.' },
  { cat: 'Marketing', title: 'Content & social media agent', text: 'Drafts posts, blogs, ad copy and newsletters in your brand voice, ready for your approval.' },
  { cat: 'eCommerce', title: 'WhatsApp commerce bot', text: 'Shows products, answers questions, takes orders and shares order status inside WhatsApp.' },
  { cat: 'Knowledge', title: 'Internal knowledge assistant', text: 'Lets your team ask questions across policies, SOPs, wikis and drives, with sources linked.' },
  { cat: 'Reporting', title: 'Automated reports & insights', text: 'Pulls data from your tools every day or week and sends clear summaries and alerts to the right people.' },
  { cat: 'Voice', title: 'AI phone receptionist', text: 'Answers calls, captures details, books callbacks and routes urgent calls, in multiple languages.' },
  { cat: 'Data', title: 'Data entry & CRM updates', text: 'Moves data between emails, sheets, CRM and ERP so records stay clean without manual typing.' },
  { cat: 'Custom', title: 'Something else?', text: 'If a task is repetitive and rule-based, an agent can probably do it. Tell us about it.' },
]

export const CLIENT_TYPES = [
  { title: 'Startups', tag: 'Launch fast', text: 'Add AI features to your product or automate operations from day one, with a lean budget and an MVP in weeks.', points: ['MVP agent in 2–4 weeks', 'Investor-ready demo', 'Scales as you grow'] },
  { title: 'Small & medium businesses', tag: 'Save time', text: 'Ready-made agents for leads, bookings, support and invoices that work with the tools you already use.', points: ['Ready-made templates', 'No tech team needed', 'Fixed, clear pricing'] },
  { title: 'Enterprises', tag: 'Scale safely', text: 'Secure, governed agent platforms that integrate with ERP, CRM and data warehouses across departments.', points: ['Private cloud deployment', 'SSO, audit & governance', 'Dedicated team & SLAs'] },
  { title: 'Agencies & IT partners', tag: 'White-label', text: 'Offer AI agents to your own clients under your brand. We build and run them in the background.', points: ['White-label delivery', 'Partner pricing', 'Co-selling support'] },
  { title: 'Education, NGOs & public sector', tag: 'Do more with less', text: 'Student and citizen help desks, document processing and reporting, built to strict data rules.', points: ['Multilingual assistants', 'Data stays in region', 'Special pricing'] },
  { title: 'Founders & professionals', tag: 'Personal AI', text: 'Doctors, lawyers, consultants and creators: an AI assistant for emails, scheduling, research and follow-ups.', points: ['Set up in days', 'Works on WhatsApp & email', 'Monthly plan'] },
]

export const PACKAGES = [
  { name: 'Starter', for: 'Small businesses & solo professionals', price: 'Fixed price', points: ['1 ready-made agent, customised', 'Up to 2 integrations', 'WhatsApp, web or email channel', 'Setup in 1–2 weeks', '30 days of support'] },
  { name: 'Growth', for: 'Growing teams & startups', price: 'Project or monthly', featured: true, points: ['Up to 3 custom agents or workflows', 'CRM, ERP & app integrations', 'Cost & performance dashboard', 'Evals and human approval steps', 'Monthly improvements & support'] },
  { name: 'Enterprise', for: 'Large organisations & public sector', price: 'Custom quote', points: ['Multi-agent platform', 'Private cloud / on-premise', 'SSO, audit logs & governance', 'Dedicated team & SLAs', 'Training & change management'] },
]

export const COMPARE = {
  cols: ['Manual work', 'Basic automation', 'QuantumPod AI agents'],
  rows: [
    ['Handles unstructured input (emails, PDFs, chats)', 'Yes, slowly', 'No', 'Yes'],
    ['Works 24/7', 'No', 'Yes', 'Yes'],
    ['Makes judgement calls & adapts', 'Yes', 'No', 'Yes, with guardrails'],
    ['Cost grows with volume', 'Linearly', 'Low', 'Low, with budgets'],
    ['Waits days for approvals', 'Yes', 'Rarely', 'Yes, durable state'],
    ['Full audit trail', 'Rarely', 'Partly', 'Yes'],
  ],
}
