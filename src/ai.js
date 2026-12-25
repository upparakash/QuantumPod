// AI agents & automation content used on the Software Development & AI page.

export const AI_PILLARS = [
  { k: 'Build', t: 'Build AI faster', d: 'Reusable agent blueprints, tool connectors and test suites mean your first agent ships in weeks, not quarters.' },
  { k: 'Deploy', t: 'Deploy to a global network', d: 'Agents run close to your users, scale down when idle and scale up when traffic spikes.' },
  { k: 'Persist', t: 'Keep state for hours or days', d: 'Long workflows survive restarts, remember context and wait for people to approve.' },
  { k: 'Control', t: 'Track costs and performance', d: 'Per-agent budgets, tracing and smart model choice keep quality high and spend predictable.' },
]

export const AI_SOLUTIONS = [
  { cat: 'Sales', title: 'Lead qualification agent', text: 'Replies to new leads in seconds, asks the right questions, scores them and books meetings.' },
  { cat: 'Support', title: 'AI customer support agent', text: 'Answers customers on web chat, WhatsApp and email 24/7 and hands hard cases to a person.' },
  { cat: 'Operations', title: 'Enquiry routing agent', text: 'Reads every enquiry, categorises it, assigns it to the right employee and reports daily.' },
  { cat: 'Finance', title: 'Invoice & document processing', text: 'Reads invoices, receipts, POs and forms, checks them and posts them into your system.' },
  { cat: 'HR', title: 'Recruiting & onboarding agent', text: 'Screens CVs, schedules interviews, answers candidates and runs onboarding checklists.' },
  { cat: 'Marketing', title: 'Content & social media agent', text: 'Drafts posts, blogs and ad copy in your brand voice, ready for approval.' },
  { cat: 'eCommerce', title: 'WhatsApp commerce bot', text: 'Shows products, answers questions, takes orders and shares order status in WhatsApp.' },
  { cat: 'Knowledge', title: 'Internal knowledge assistant', text: 'Lets staff ask questions across policies, SOPs and documents, with sources linked.' },
  { cat: 'Reporting', title: 'Automated reports & insights', text: 'Pulls data from your tools and sends clear summaries and alerts on schedule.' },
  { cat: 'Voice', title: 'AI phone receptionist', text: 'Answers calls, captures details, books callbacks and routes urgent calls.' },
  { cat: 'Data', title: 'Data entry & CRM updates', text: 'Moves data between emails, sheets, CRM and ERP without manual typing.' },
  { cat: 'Custom', title: 'Something else?', text: 'If a task is repetitive and rule-based, it can probably be automated. Tell us about it.' },
]

export const DEV_PROCESS = [
  { n: '01', title: 'Discover', text: 'Understand your process, input, problem and expected output.' },
  { n: '02', title: 'Design', text: 'Solution design, screens, integrations and a fixed proposal.' },
  { n: '03', title: 'Build', text: 'Agile development with demos every sprint.' },
  { n: '04', title: 'Test', text: 'Quality, security and performance testing on real data.' },
  { n: '05', title: 'Launch', text: 'Deployment, training and handover documents.' },
  { n: '06', title: 'Support', text: 'Maintenance, monitoring and continuous improvement.' },
]

export const DEV_MODELS = [
  { n: 'A', title: 'Fixed-scope project', best: 'A clearly defined requirement', text: 'Fixed price and timeline for a defined application, automation or agent.' },
  { n: 'B', title: 'Dedicated team', best: 'Ongoing product development', text: 'Developers, testers and a project lead working as your extended team.' },
  { n: 'C', title: 'Maintenance & support', best: 'Applications already live', text: 'Monitoring, bug fixes, updates, cloud management and enhancements.' },
  { n: 'D', title: 'Consulting & audit', best: 'Knowing where to start', text: 'Process and technology review with a prioritised automation roadmap.' },
]

export const AI_SECURITY = [
  { title: 'Your data stays yours', text: 'Deploy in your cloud or region. Data is never used to train public models.' },
  { title: 'Least-privilege access', text: 'Agents only get the permissions each task needs.' },
  { title: 'Human approval', text: 'Payments, customer emails and other risky actions wait for a person.' },
  { title: 'Full audit trail', text: 'Every action and decision is logged and searchable.' },
  { title: 'Personal data protection', text: 'Personal data is masked before it reaches an AI model when not needed.' },
  { title: 'Secure engineering', text: 'Code reviews, encrypted data and secure cloud configuration by default.' },
]

export const TECH_STACK = [
  { group: 'Web & Mobile', items: ['React', 'Next.js', 'Angular', 'Node.js', 'Python', 'Java', '.NET', 'PHP / Laravel', 'Flutter', 'React Native', 'Android', 'iOS'] },
  { group: 'AI & Automation', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Open-source models', 'LangChain', 'RAG / vector search', 'n8n', 'Zapier / Make', 'Power Automate'] },
  { group: 'Cloud & Data', items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { group: 'Business apps', items: ['Salesforce', 'Zoho', 'HubSpot', 'SAP', 'Tally', 'Shopify', 'WhatsApp Business API', 'Microsoft 365', 'Google Workspace'] },
]

export const AI_COMPARE = {
  cols: ['Manual work', 'Basic automation', 'AI agents'],
  rows: [
    ['Handles emails, PDFs and chats', 'Yes, slowly', 'No', 'Yes'],
    ['Works 24/7', 'No', 'Yes', 'Yes'],
    ['Makes judgement calls', 'Yes', 'No', 'Yes, with guardrails'],
    ['Cost as volume grows', 'Rises with staff', 'Low', 'Low, with budgets'],
    ['Waits days for approvals', 'Yes', 'Rarely', 'Yes'],
    ['Full audit trail', 'Rarely', 'Partly', 'Yes'],
  ],
}

export const SOFTWARE_FAQ = [
  { q: 'Do I need a technical specification to start?', a: 'No. Describe your current process, the problem and the output you expect. Our team turns that into a solution design and proposal.' },
  { q: 'What is an AI agent?', a: 'An AI agent is software that uses an AI model to plan, use your tools and complete multi-step tasks, such as reading enquiries, updating records and sending reports, with human approval where needed.' },
  { q: 'Can you improve our existing application?', a: 'Yes. We enhance, modernise, integrate and maintain existing web, mobile and enterprise applications.' },
  { q: 'How long does a project take?', a: 'A focused automation or agent usually takes 3 to 6 weeks. Larger applications are delivered in phases with working software every sprint.' },
  { q: 'Do you provide support after launch?', a: 'Yes. We offer maintenance and support plans covering monitoring, fixes, updates and enhancements.' },
]
