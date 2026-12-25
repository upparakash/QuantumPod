// Every enquiry form on the site. Each form sends its leads under a category,
// so they land in separate tabs of the leads sheet (see backend/README.md).
//
// Field keys: n = name, l = label, t = type, o = options, r = required, f = full width, ph = placeholder
// Types: text, email, tel, url, number, select, textarea, radio, checks, file

const CONTACT = (company = 'Company Name') => [
  { n: 'company', l: company, t: 'text', r: true },
  { n: 'contactPerson', l: 'Contact Person', t: 'text', r: true },
  { n: 'email', l: 'Email Address', t: 'email', r: true },
  { n: 'mobile', l: 'Mobile Number', t: 'tel', r: true },
]

const FILE_TYPES = '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg'

export const REQUIREMENT_TYPES = ['New Software Development', 'Existing Application Enhancement', 'Business Process Automation', 'AI Agent Development', 'Web / Mobile Application', 'CRM / ERP / LMS / HRMS', 'API / System Integration', 'Other']
export const PRODUCT_OPTIONS = ['Learning Management System (LMS)', 'Vendor Management System (VMS)', 'HRMS & Recruitment Software', 'CRM Solution', 'Business Automation Product', 'Business Management / Enterprise App', 'Partner product / Other']
export const PARTNERSHIP_TYPES = ['Technology & Development Partnership', 'Software Product Sales Partnership', 'IT / Non-IT Recruitment Partnership', 'Digital Marketing Partnership']
const EXPERIENCE = ['Fresher', '1–3 years', '3–5 years', '5–8 years', '8–12 years', '12+ years']

export const FORMS = {
  consultation: {
    title: 'Book a Free Consultation',
    intro: 'Tell us what you need and our team will call you back, usually within one business day.',
    submit: 'Book My Consultation',
    category: (v) => ({
      'Software Development & AI': 'Software Development Leads',
      'IT Products & Software': 'Product Demo Requests',
      'IT / Non-IT Staffing': 'IT Staffing Requirements',
      'Digital Marketing': 'Digital Marketing Leads',
      'Partnership': 'Business Partnerships',
    })[v.interest] || 'General Business Inquiries',
    fields: [
      { n: 'name', l: 'Full Name', t: 'text', r: true },
      { n: 'company', l: 'Company', t: 'text' },
      { n: 'email', l: 'Email Address', t: 'email', r: true },
      { n: 'mobile', l: 'Mobile Number', t: 'tel', r: true },
      { n: 'interest', l: 'I am interested in', t: 'select', r: true, o: ['Software Development & AI', 'IT Products & Software', 'IT / Non-IT Staffing', 'Digital Marketing', 'Partnership', 'Something else'] },
      { n: 'preferredTime', l: 'Best time to call', t: 'select', o: ['As soon as possible', 'Morning (9am – 12pm)', 'Afternoon (12pm – 4pm)', 'Evening (4pm – 7pm)'] },
      { n: 'message', l: 'How can we help?', t: 'textarea', f: true },
    ],
  },

  software: {
    title: 'Submit Your Software Requirement',
    intro: 'Describe your business problem in your own words. You do not need to know the technology: tell us what happens today and what you want to happen.',
    submit: 'Submit Your Requirement',
    category: (v) => (['AI Agent Development', 'Business Process Automation'].includes(v.requirementType) || v.aiAutomation === 'Yes'
      ? 'AI Automation Leads' : 'Software Development Leads'),
    fields: [
      ...CONTACT(),
      { n: 'industry', l: 'Industry / Business Type', t: 'text', r: true, ph: 'e.g. Education, Manufacturing, Retail' },
      { n: 'requirementType', l: 'Type of Requirement', t: 'select', r: true, o: REQUIREMENT_TYPES },
      { n: 'currentProcess', l: 'What is your current business process or input?', t: 'textarea', r: true, f: true, ph: 'e.g. We receive hundreds of customer enquiries by email and WhatsApp and sort them manually.' },
      { n: 'problem', l: 'What problem are you trying to solve?', t: 'textarea', r: true, f: true, ph: 'e.g. Replies are slow, enquiries get missed and we have no reports.' },
      { n: 'expectedOutput', l: 'What output or result do you expect?', t: 'textarea', r: true, f: true, ph: 'e.g. A system that reads each enquiry, categorises it, assigns it to an employee and sends daily reports.' },
      { n: 'aiAutomation', l: 'Do you require AI or automation integration?', t: 'radio', r: true, o: ['Yes', 'No', 'Not sure'] },
      { n: 'timeline', l: 'Expected project timeline', t: 'select', r: true, o: ['As soon as possible', 'Within 1 month', '1–3 months', '3–6 months', '6+ months', 'Flexible'] },
      { n: 'budget', l: 'Approximate budget', t: 'select', r: true, o: ['Under ₹1 lakh', '₹1 – 5 lakh', '₹5 – 15 lakh', '₹15 – 50 lakh', '₹50 lakh+', 'Not decided yet'] },
      { n: 'document', l: 'Upload Requirement Document (optional)', t: 'file', f: true, accept: FILE_TYPES },
    ],
  },

  productDemo: {
    title: 'Looking for a Software Product?',
    intro: 'Book a demo or get a quote for our own or partner software products.',
    submit: 'Book a Product Demo',
    category: () => 'Product Demo Requests',
    fields: [
      ...CONTACT(),
      { n: 'product', l: 'Product Interested In', t: 'select', r: true, o: PRODUCT_OPTIONS },
      { n: 'users', l: 'Number of Users / Employees', t: 'select', r: true, o: ['1–25', '26–100', '101–500', '501–2,000', '2,000+'] },
      { n: 'requirement', l: 'Business Requirement', t: 'textarea', r: true, f: true, ph: 'What do you want the product to do for your team?' },
      { n: 'demo', l: 'Demo Requirement', t: 'radio', r: true, o: ['Online demo', 'In-person demo', 'No demo, just a quote'] },
      { n: 'budget', l: 'Expected Budget', t: 'text', ph: 'e.g. ₹50,000 per year' },
    ],
  },

  productPartner: {
    title: 'Want to Promote Your Software Product?',
    intro: 'Software companies and product owners: tell us about your product and how you would like QPod to help sell it.',
    submit: 'Become a Product Sales Partner',
    category: () => 'Product Sales Partnerships',
    fields: [
      { n: 'company', l: 'Company Name', t: 'text', r: true },
      { n: 'productName', l: 'Product Name', t: 'text', r: true },
      { n: 'productUrl', l: 'Website / Product URL', t: 'url', r: true, ph: 'https://' },
      { n: 'productCategory', l: 'Product Category', t: 'select', r: true, o: ['HR & Recruitment', 'Education / LMS', 'CRM & Sales', 'ERP & Finance', 'Marketing', 'Productivity & Collaboration', 'Security', 'Industry-specific', 'Other'] },
      { n: 'description', l: 'Product Description', t: 'textarea', r: true, f: true },
      { n: 'targetCustomers', l: 'Target Customers', t: 'textarea', r: true, f: true, ph: 'Industries, company size, roles' },
      { n: 'pricingModel', l: 'Pricing Model', t: 'select', r: true, o: ['Subscription / SaaS', 'Per user', 'One-time licence', 'Freemium', 'Custom / enterprise'] },
      { n: 'partnershipType', l: 'Partnership Type', t: 'select', r: true, o: ['Reseller', 'Referral', 'Channel / distribution', 'White-label', 'Co-marketing'] },
      { n: 'supportRequired', l: 'Sales / Marketing Support Required', t: 'checks', f: true, o: ['Lead generation', 'Product demos', 'Digital marketing', 'Direct sales', 'Customer onboarding'] },
      { n: 'contactPerson', l: 'Contact Person', t: 'text', r: true },
      { n: 'email', l: 'Email Address', t: 'email', r: true },
      { n: 'mobile', l: 'Mobile Number', t: 'tel', r: true },
      { n: 'brochure', l: 'Product Brochure (optional)', t: 'file', f: true, accept: FILE_TYPES },
    ],
  },

  hiring: {
    title: 'Submit Hiring Requirement',
    intro: 'For companies and employers. Share your open positions and we will send a shortlist of screened candidates.',
    submit: 'Submit Hiring Requirement',
    category: (v) => (v.staffingType === 'Non-IT' ? 'Non-IT Bulk Hiring' : 'IT Staffing Requirements'),
    fields: [
      ...CONTACT(),
      { n: 'staffingType', l: 'Hiring for', t: 'radio', r: true, o: ['IT', 'Non-IT'] },
      { n: 'jobTitle', l: 'Job Title / Technology', t: 'text', r: true, ph: 'e.g. Java Developer, Sales Executive' },
      { n: 'positions', l: 'Number of Positions', t: 'number', r: true },
      { n: 'experience', l: 'Experience Required', t: 'select', r: true, o: EXPERIENCE },
      { n: 'location', l: 'Location', t: 'text', r: true, ph: 'City / Remote / Hybrid' },
      { n: 'budget', l: 'Budget / CTC', t: 'text', r: true, ph: 'e.g. ₹8–12 LPA or ₹/hour' },
      { n: 'employmentType', l: 'Employment Type', t: 'select', r: true, o: ['Full-Time', 'Contract', 'C2H (Contract-to-Hire)', 'C2C (Corp-to-Corp)', 'Bulk Hiring', 'RPO'] },
      { n: 'notes', l: 'Additional details', t: 'textarea', f: true },
      { n: 'jobDescription', l: 'Job Description (optional)', t: 'file', f: true, accept: FILE_TYPES },
    ],
  },

  vendor: {
    title: 'Register as a Recruitment Partner',
    intro: 'Recruitment agencies, staffing companies, independent recruiters and freelance HR consultants: collaborate with QPod on live requirements.',
    submit: 'Register as a Recruitment Partner',
    category: () => 'Vendor Collaborations',
    fields: [
      { n: 'agency', l: 'Vendor / Agency Name', t: 'text', r: true },
      { n: 'contactPerson', l: 'Contact Person', t: 'text', r: true },
      { n: 'email', l: 'Email Address', t: 'email', r: true },
      { n: 'mobile', l: 'Mobile Number', t: 'tel', r: true },
      { n: 'location', l: 'Location', t: 'text', r: true },
      { n: 'recruitmentType', l: 'Recruitment Type', t: 'radio', r: true, o: ['IT', 'Non-IT', 'Both'] },
      { n: 'expertise', l: 'Areas of Expertise', t: 'textarea', r: true, f: true, ph: 'Roles, industries and levels you hire for' },
      { n: 'technologies', l: 'Technologies Handled', t: 'text', f: true, ph: 'e.g. Java, SAP, Salesforce, Data, DevOps' },
      { n: 'experience', l: 'Client Base / Recruitment Experience', t: 'textarea', r: true, f: true },
      { n: 'collaborationType', l: 'Type of Collaboration', t: 'select', r: true, o: ['Resume sourcing', 'Full-cycle recruitment', 'Bench sales / C2C', 'Bulk hiring support', 'Sub-vendor on client roles', 'Open to all'] },
      { n: 'website', l: 'Company Website / LinkedIn Profile', t: 'url', r: true, ph: 'https://' },
    ],
  },

  marketing: {
    title: 'Get a Digital Marketing Proposal',
    intro: 'Tell us about your business and goals. We will send a tailored proposal and recommend the right package.',
    submit: 'Get My Proposal',
    category: () => 'Digital Marketing Leads',
    fields: [
      ...CONTACT(),
      { n: 'industry', l: 'Industry', t: 'text', r: true },
      { n: 'website', l: 'Current Website', t: 'url', ph: 'https://' },
      { n: 'socialLinks', l: 'Social Media Links', t: 'textarea', f: true, ph: 'Instagram, Facebook, LinkedIn, YouTube…' },
      { n: 'objectives', l: 'Marketing Objectives', t: 'checks', r: true, f: true, o: ['Brand awareness', 'More leads', 'Website traffic', 'Online sales', 'Social media growth', 'Employer branding'] },
      { n: 'package', l: 'Package of interest', t: 'select', r: true, o: ['Starter – Digital Presence', 'Growth – Brand & Lead Generation', 'Business Pro – Complete Digital Growth', 'Not sure – please recommend'] },
      { n: 'expectedLeads', l: 'Expected leads per month', t: 'text', ph: 'e.g. 50' },
      { n: 'budget', l: 'Monthly marketing budget', t: 'select', r: true, o: ['Under ₹15,000', '₹15,000 – 40,000', '₹40,000 – 1 lakh', '₹1 – 3 lakh', '₹3 lakh+', 'Not decided yet'] },
      { n: 'notes', l: 'Anything else?', t: 'textarea', f: true },
    ],
  },

  partner: {
    title: 'Become a QPod Partner',
    intro: 'Tell us about your company and the kind of collaboration you have in mind.',
    submit: 'Become a QPod Partner',
    category: (v) => ({
      'Software Product Sales Partnership': 'Product Sales Partnerships',
      'IT / Non-IT Recruitment Partnership': 'Vendor Collaborations',
      'Digital Marketing Partnership': 'Marketing Partnerships',
    })[v.partnershipType] || 'Technology Partnerships',
    fields: [
      { n: 'partnershipType', l: 'Partnership Type', t: 'select', r: true, o: PARTNERSHIP_TYPES },
      { n: 'partnerCategory', l: 'You are a', t: 'select', r: true, o: ['Software Development Company', 'SaaS Product Company', 'IT Staffing Company', 'Recruitment Vendor', 'Independent Recruiter', 'Digital Marketing Agency', 'Technology Consultant', 'Business Development Partner', 'Other'] },
      ...CONTACT(),
      { n: 'website', l: 'Website / LinkedIn', t: 'url', ph: 'https://' },
      { n: 'proposal', l: 'How would you like to collaborate?', t: 'textarea', r: true, f: true },
    ],
  },

  candidate: {
    title: 'Submit Your Resume',
    intro: 'Share your profile and we will contact you when a matching IT or Non-IT opportunity opens.',
    submit: 'Submit My Resume',
    category: () => 'Candidate Applications',
    fields: [
      { n: 'name', l: 'Full Name', t: 'text', r: true },
      { n: 'email', l: 'Email Address', t: 'email', r: true },
      { n: 'mobile', l: 'Mobile Number', t: 'tel', r: true },
      { n: 'location', l: 'Current Location', t: 'text', r: true },
      { n: 'staffingType', l: 'Job Category', t: 'radio', r: true, o: ['IT', 'Non-IT'] },
      { n: 'role', l: 'Role / Key Skills', t: 'text', r: true, ph: 'e.g. React Developer, HR Executive' },
      { n: 'experience', l: 'Total Experience', t: 'select', r: true, o: EXPERIENCE },
      { n: 'employmentType', l: 'Preferred Employment Type', t: 'select', r: true, o: ['Full-Time', 'Contract', 'C2H', 'C2C', 'Any'] },
      { n: 'currentCtc', l: 'Current CTC', t: 'text' },
      { n: 'expectedCtc', l: 'Expected CTC', t: 'text' },
      { n: 'noticePeriod', l: 'Notice Period', t: 'select', r: true, o: ['Immediate', '15 days', '30 days', '60 days', '90 days'] },
      { n: 'linkedin', l: 'LinkedIn Profile', t: 'url', ph: 'https://' },
      { n: 'resume', l: 'Upload Resume', t: 'file', r: true, f: true, accept: '.pdf,.doc,.docx' },
    ],
  },

  contact: {
    title: 'Send Us a Message',
    intro: 'General business enquiries. We reply within one business day.',
    submit: 'Send Message',
    category: (v) => ({
      'Software & AI Solutions': 'Software Development Leads',
      'IT Products': 'Product Demo Requests',
      'Staffing': 'IT Staffing Requirements',
      'Digital Marketing': 'Digital Marketing Leads',
      'Partnership': 'Business Partnerships',
      'Careers': 'Candidate Applications',
    })[v.subject] || 'General Business Inquiries',
    fields: [
      { n: 'name', l: 'Full Name', t: 'text', r: true },
      { n: 'company', l: 'Company', t: 'text' },
      { n: 'email', l: 'Email Address', t: 'email', r: true },
      { n: 'mobile', l: 'Mobile Number', t: 'tel', r: true },
      { n: 'subject', l: 'Subject', t: 'select', r: true, f: true, o: ['Software & AI Solutions', 'IT Products', 'Staffing', 'Digital Marketing', 'Partnership', 'Careers', 'Other'] },
      { n: 'message', l: 'Message', t: 'textarea', r: true, f: true },
    ],
  },
}
