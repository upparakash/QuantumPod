// Text content for the four business verticals and shared sections.
// Plain JS (no JSX) so the build script can use it for search-engine data.

export const VERTICALS = [
  {
    id: 'software', n: '01', icon: 'code',
    title: 'Software Development & AI Solutions', short: 'Software & AI Automation',
    tagline: 'Turn your business ideas into digital solutions.',
    text: 'Custom software, web and mobile apps, workflow automation and AI agents built around how your business really works.',
    services: ['Web Application Development', 'Mobile Application Development', 'Custom Software Development', 'AI Agents & Agentic AI Solutions', 'Business Process Automation', 'CRM, ERP, LMS & HRMS Solutions', 'Existing Application Enhancement', 'API Development & Integration', 'Blockchain Development', 'Cloud Solutions & Maintenance'],
  },
  {
    id: 'products', n: '02', icon: 'box',
    title: 'IT Product Sales & Partnerships', short: 'IT Products & Software Sales',
    tagline: 'Discover. Promote. Sell. Scale technology products.',
    text: 'Our own LMS, VMS, HRMS and automation products, plus marketing and sales for partner software companies.',
    services: ['Learning Management System (LMS)', 'Vendor Management System (VMS)', 'HRMS & Recruitment Software', 'Business Automation Products', 'SaaS Product Sales', 'B2B Software Sales', 'B2C Product Sales', 'Technology Partnerships & Reselling', 'Third-Party Software Promotion'],
  },
  {
    id: 'staffing', n: '03', icon: 'people',
    title: 'IT & Non-IT Staffing Solutions', short: 'IT & Non-IT Staffing',
    tagline: 'Connecting businesses with the right talent.',
    text: 'Full-time, contract, C2C and C2H hiring for IT and Non-IT roles, from single specialists to bulk hiring.',
    services: ['Permanent / Full-Time Recruitment', 'Contract Staffing', 'Contract-to-Hire (C2H)', 'Corp-to-Corp (C2C) Hiring', 'IT Recruitment', 'Non-IT Recruitment', 'Bulk Hiring Solutions', 'Recruitment Process Outsourcing (RPO)', 'Staff Augmentation'],
  },
  {
    id: 'marketing', n: '04', icon: 'megaphone',
    title: 'Digital Marketing Solutions', short: 'Digital Marketing',
    tagline: 'Build your brand. Reach your audience. Generate business.',
    text: 'SEO, social media, paid ads, branding, content and B2B lead generation as one growth programme.',
    services: ['Search Engine Optimization (SEO)', 'Social Media Marketing', 'Google Ads & Paid Campaigns', 'Facebook & Instagram Advertising', 'Content Marketing', 'Website Design & Branding', 'Lead Generation', 'Email Marketing', 'Digital Brand Management'],
  },
]

/* ---------- 01 Software ---------- */
export const SOFTWARE_CAPS = [
  { icon: 'code', title: 'Custom Software Development', text: 'Software designed around your exact process, not the other way round.' },
  { icon: 'device', title: 'Web & Mobile Applications', text: 'Fast, secure web apps and Android / iOS apps your users enjoy.' },
  { icon: 'flow', title: 'Business Process Automation', text: 'Remove manual, repetitive steps across email, sheets, CRM and ERP.' },
  { icon: 'spark', title: 'AI-Powered Automation', text: 'Add AI to read documents, classify requests and draft responses.' },
  { icon: 'agent', title: 'AI Agents & Agentic AI', text: 'Agents that plan, use your tools and complete multi-step tasks.' },
  { icon: 'grid', title: 'CRM, ERP, LMS & HRMS', text: 'Business systems built or customised for your teams.' },
  { icon: 'wrench', title: 'Application Enhancement', text: 'Modernise, speed up and extend the applications you already have.' },
  { icon: 'plug', title: 'API & System Integration', text: 'Connect your apps so data flows without copy-paste.' },
  { icon: 'cloud', title: 'Cloud, Blockchain & Enterprise', text: 'Cloud migration and maintenance, blockchain and enterprise solutions.' },
]

export const REQUIREMENT_EXAMPLE = {
  input: 'A company receives hundreds of customer enquiries every day by email and WhatsApp, and staff sort them by hand.',
  output: 'An automated system where AI agents read each enquiry, categorise it, assign it to the right employee and generate daily reports.',
}

/* ---------- 02 Products ---------- */
export const OWN_PRODUCTS = [
  { icon: 'book', title: 'Learning Management System (LMS)', demo: 'Learning Management System (LMS)', text: 'Courses, assessments, certificates and progress tracking for schools, colleges and corporate training.' },
  { icon: 'clip', title: 'Vendor Management System (VMS)', demo: 'Vendor Management System (VMS)', text: 'Onboard vendors, manage requirements, submissions, timesheets and invoices in one place.' },
  { icon: 'people', title: 'HRMS & Recruitment Software', demo: 'HRMS & Recruitment Software', text: 'Hiring pipeline, employee records, attendance, leave and payroll-ready reports.' },
  { icon: 'chart', title: 'CRM Solutions', demo: 'CRM Solution', text: 'Leads, follow-ups, deals and customer history for sales teams of every size.' },
  { icon: 'flow', title: 'Business Automation Products', demo: 'Business Automation Product', text: 'Ready-to-use automation for approvals, documents, notifications and reporting.' },
  { icon: 'grid', title: 'Business Management & Enterprise Apps', demo: 'Business Management / Enterprise App', text: 'Customisable business management applications and other proprietary products.' },
]

export const PARTNER_ACTIVITIES = ['Software Product Marketing', 'B2B Product Sales', 'Product Demonstrations', 'Lead Generation', 'Customer Acquisition', 'Channel Sales Partnerships', 'Reseller & Referral Partnerships', 'Enterprise Product Promotions']

export const SALES_CHANNELS = [
  { title: 'SaaS Product Sales', text: 'Subscription sales, trials and onboarding for cloud products.' },
  { title: 'B2B Software Sales', text: 'Outbound and inbound sales to companies, with demos and proposals.' },
  { title: 'B2C Product Sales', text: 'Digital campaigns and channels that reach individual buyers.' },
  { title: 'Partnerships & Reselling', text: 'Reseller, referral and channel programmes that grow your reach.' },
  { title: 'Third-Party Promotion', text: 'Marketing and promotion for partner software brands.' },
]

export const PRODUCT_PARTNER_STEPS = [
  { n: '01', title: 'Share your product', text: 'Tell us about your product, pricing and target customers.' },
  { n: '02', title: 'Agree the model', text: 'Reseller, referral, channel or co-marketing: we agree terms that suit both.' },
  { n: '03', title: 'Go to market', text: 'We run campaigns, demos and outreach to qualified buyers.' },
  { n: '04', title: 'Close & grow', text: 'We close deals, onboard customers and report on every lead.' },
]

/* ---------- 03 Staffing ---------- */
export const IT_STAFFING = ['Full-Time Recruitment', 'Contract Staffing', 'C2C (Corp-to-Corp)', 'C2H (Contract-to-Hire)', 'IT Staff Augmentation', 'Technology-Based Hiring', 'Bulk IT Recruitment']
export const NONIT_STAFFING = ['Bulk Hiring', 'Corporate Recruitment', 'Sales & Marketing Recruitment', 'Operations & Back Office Hiring', 'BPO / Customer Support Hiring', 'Industry-Specific Recruitment']

export const HIRING_MODELS = [
  { title: 'Permanent / Full-Time', text: 'We source, screen and shortlist candidates who join your payroll.' },
  { title: 'Contract Staffing', text: 'Skilled people on our payroll for a fixed period or project.' },
  { title: 'Contract-to-Hire (C2H)', text: 'Try a candidate on contract first, then convert to full-time.' },
  { title: 'Corp-to-Corp (C2C)', text: 'Engage consultants through their own company or our vendor network.' },
  { title: 'Staff Augmentation', text: 'Add developers, testers or specialists to your team quickly.' },
  { title: 'Bulk Hiring', text: 'High-volume hiring drives for sales, BPO, operations and freshers.' },
  { title: 'RPO', text: 'We run part or all of your recruitment process as your hiring team.' },
]

export const HIRING_STEPS = [
  { n: '01', title: 'Requirement', text: 'Share the role, skills, budget and timeline.' },
  { n: '02', title: 'Sourcing', text: 'Our recruiters and vendor network find matching profiles.' },
  { n: '03', title: 'Screening', text: 'Skill checks and interviews before you see a CV.' },
  { n: '04', title: 'Shortlist', text: 'You get a focused shortlist, usually within days.' },
  { n: '05', title: 'Interviews', text: 'We schedule interviews and collect feedback.' },
  { n: '06', title: 'Onboarding', text: 'Offer, joining and follow-up until the candidate settles in.' },
]

/* ---------- 04 Marketing ---------- */
export const MARKETING_SERVICES = [
  { icon: 'chat', title: 'Social Media Management', items: ['Instagram, Facebook & LinkedIn management', 'Content calendar planning', 'Post & creative design', 'Reels & short video content', 'Account handling & audience engagement'] },
  { icon: 'pen', title: 'Digital Branding & Creative', items: ['Brand identity', 'Logo & graphic design', 'Business presentations', 'Corporate profiles', 'Marketing creatives'] },
  { icon: 'target', title: 'Performance Marketing', items: ['Google Ads', 'Meta (Facebook & Instagram) Ads', 'Lead generation campaigns', 'Campaign management', 'Conversion optimisation'] },
  { icon: 'search', title: 'SEO & Website Marketing', items: ['Search engine optimisation', 'Website content optimisation', 'Landing page development', 'Google Business Profile optimisation', 'Website traffic growth'] },
  { icon: 'handshake', title: 'B2B Marketing & Lead Generation', items: ['LinkedIn marketing', 'Corporate lead generation', 'Email marketing', 'Business outreach campaigns', 'Appointment generation'] },
  { icon: 'video', title: 'Video & Content Marketing', items: ['Promotional videos', 'Corporate videos', 'Product explainer videos', 'Reels & short-form videos', 'Content strategy'] },
]

export const MARKETING_PACKAGES = [
  { name: 'Starter', sub: 'Digital Presence', points: ['Social media account management', 'Monthly content calendar', '8–12 social media creatives', 'Basic account optimisation', 'Monthly performance report'] },
  { name: 'Growth', sub: 'Brand & Lead Generation', featured: true, points: ['Social media management', '12–16 creatives', 'Reels / short videos', 'SEO basics', 'Lead generation campaign management', 'Monthly analytics report'] },
  { name: 'Business Pro', sub: 'Complete Digital Growth', points: ['Complete social media management', 'Content & video marketing', 'SEO strategy', 'Google / Meta ads management', 'LinkedIn B2B marketing', 'Lead generation & brand strategy', 'Performance analytics'] },
]

export const MARKETING_STEPS = [
  { n: '01', title: 'Audit', text: 'We review your website, social pages, competitors and current results.' },
  { n: '02', title: 'Strategy', text: 'Goals, audience, channels and a monthly plan with clear targets.' },
  { n: '03', title: 'Create', text: 'Creatives, videos, content and landing pages in your brand voice.' },
  { n: '04', title: 'Launch', text: 'Campaigns go live across the right channels.' },
  { n: '05', title: 'Optimise', text: 'We test, adjust budgets and improve what converts.' },
  { n: '06', title: 'Report', text: 'Monthly reports on reach, leads and cost per lead.' },
]

/* ---------- Partnerships ---------- */
export const PARTNER_TYPES = ['Software Development Companies', 'SaaS Product Companies', 'IT Staffing Companies', 'Recruitment Vendors', 'Independent Recruiters', 'Digital Marketing Agencies', 'Technology Consultants', 'Business Development Partners']

export const PARTNERSHIP_OPTIONS = [
  { id: 'tech', icon: 'code', title: 'Technology & Development Partnership', text: 'Co-deliver projects, share overflow work or white-label development and AI solutions.', form: 'partner', preset: { partnershipType: 'Technology & Development Partnership' } },
  { id: 'product', icon: 'box', title: 'Software Product Sales Partnership', text: 'Let us market, demo and sell your software product to our business network.', form: 'productPartner', preset: {} },
  { id: 'recruit', icon: 'people', title: 'IT / Non-IT Recruitment Partnership', text: 'Agencies, vendors and independent recruiters: work on our live IT and Non-IT requirements.', form: 'vendor', preset: {} },
  { id: 'marketing', icon: 'megaphone', title: 'Digital Marketing Partnership', text: 'Agencies and freelancers: collaborate on campaigns, content and client delivery.', form: 'partner', preset: { partnershipType: 'Digital Marketing Partnership' } },
]

/* ---------- Shared ---------- */
export const WHY_QPOD = [
  { n: '01', title: 'One partner, four capabilities', text: 'Software, products, people and marketing from one team, so nothing gets lost between vendors.' },
  { n: '02', title: 'Business first', text: 'We start from your process, problem and expected result, then choose the technology.' },
  { n: '03', title: 'Fast and transparent', text: 'Clear proposals, regular updates and one point of contact.' },
  { n: '04', title: 'Built to grow with you', text: 'From a first project to a long-term partnership as your business scales.' },
]

export const INDUSTRIES = ['Information Technology', 'SaaS & Software', 'Education & EdTech', 'Healthcare', 'Banking & FinTech', 'Retail & eCommerce', 'Manufacturing', 'Logistics', 'Real Estate', 'BPO & Customer Support', 'Recruitment & HR', 'Startups & SMEs']

// Add approved client logos here, e.g. { name: 'Acme Ltd', src: 'clients/acme.svg' }
// (put the image files in public/clients/). The logo section stays hidden while this list is empty.
export const CLIENT_LOGOS = []

export const HOME_FAQ = [
  { q: 'What does QPod Technologies do?', a: 'QPod Technologies works across four areas: custom software and AI automation, IT product sales and partnerships, IT and Non-IT staffing, and digital marketing.' },
  { q: 'Can you build software based on my business requirement?', a: 'Yes. Describe your current process, the problem and the result you expect in our requirement form, and we will propose the right software or automation solution.' },
  { q: 'Do you provide C2C and C2H staffing?', a: 'Yes. We provide full-time recruitment, contract staffing, contract-to-hire (C2H), corp-to-corp (C2C), staff augmentation, bulk hiring and RPO for IT and Non-IT roles.' },
  { q: 'Can you sell or promote our software product?', a: 'Yes. Through our product sales partnership we market, demo and sell partner software products, as reseller, referral or channel partner.' },
  { q: 'Can recruitment agencies work with QPod?', a: 'Yes. Recruitment agencies, staffing companies, independent recruiters and freelance HR consultants can register as QPod recruitment partners.' },
  { q: 'Is advertising spend included in digital marketing packages?', a: 'No. Packages cover management, creative and reporting. Ad spend on Google, Meta or LinkedIn is quoted separately and paid directly to the platform.' },
]
