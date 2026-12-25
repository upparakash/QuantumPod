// Site-wide settings and the list of pages.
// Plain JS (no JSX) so the build script can import it too.

// Final public address of the site. Used for canonical links, sitemap and Google data.
export const SITE_URL = 'https://www.qpodtech.com/'
export const COMPANY = 'QuantumPod Technologies'
export const SHORT_NAME = 'QPod'
export const TAGLINE = 'Decode the tech future'

export const PAGES = [
  {
    id: 'home', slug: '', nav: 'Home',
    title: 'QuantumPod Technologies (QPod) | Software, AI Automation, IT Products, Staffing & Digital Marketing',
    description: 'QPod Technologies builds custom software and AI automation, sells its own and partner software products, provides IT & Non-IT staffing (Full-Time, C2C, C2H) and runs complete digital marketing.',
  },
  {
    id: 'about', slug: 'about-us/', nav: 'About Us',
    title: 'About QuantumPod Technologies (QPod) | Multi-Service Technology Partner',
    description: 'Learn about QPod Technologies: a technology and business solutions partner for software, AI automation, IT products, staffing and digital marketing.',
  },
  {
    id: 'software', slug: 'software-development/', nav: 'Software & AI',
    title: 'Software Development & AI Agent Solutions | QPod Technologies',
    description: 'Custom software, web and mobile apps, AI agents, agentic AI, business process automation, CRM/ERP/LMS/HRMS, API integration, blockchain and cloud solutions. Submit your requirement.',
  },
  {
    id: 'products', slug: 'it-product-sales/', nav: 'IT Products',
    title: 'IT Product Sales & Software Partnerships | LMS, VMS, HRMS, CRM | QPod',
    description: 'Buy LMS, VMS, HRMS, recruitment and business automation software, or partner with QPod to market, promote and sell your SaaS or B2B software product.',
  },
  {
    id: 'staffing', slug: 'staffing-solutions/', nav: 'Staffing',
    title: 'IT & Non-IT Staffing Solutions | Full-Time, C2C, C2H, Contract | QPod',
    description: 'IT and Non-IT recruitment across India: permanent hiring, contract staffing, C2C, C2H, bulk hiring, RPO and staff augmentation. Recruitment vendors welcome.',
  },
  {
    id: 'marketing', slug: 'digital-marketing/', nav: 'Digital Marketing',
    title: 'Digital Marketing Services | SEO, Social Media, Google & Meta Ads | QPod',
    description: 'SEO, social media management, Google and Meta ads, branding, content, video and B2B lead generation. Starter, Growth and Business Pro packages.',
  },
  {
    id: 'clients', slug: 'clients/', nav: 'Clients',
    title: 'Clients & Industries | QPod Technologies',
    description: 'Businesses across technology, recruitment and enterprise solutions trust QPod Technologies.',
  },
  {
    id: 'partner', slug: 'partner-with-us/', nav: 'Partner With Us',
    title: 'Partner With QPod | Technology, Product Sales, Recruitment & Marketing Partnerships',
    description: 'Software companies, SaaS products, staffing firms, recruitment vendors, agencies and consultants: become a QPod partner.',
  },
  {
    id: 'contact', slug: 'contact-us/', nav: 'Contact Us',
    title: 'Contact QPod Technologies | Book a Free Consultation',
    description: 'Contact QPod Technologies by form, phone or WhatsApp for software, AI automation, IT products, staffing or digital marketing.',
  },
  {
    id: 'careers', slug: 'careers/', nav: null,
    title: 'Careers & Job Opportunities | Submit Your Resume | QPod',
    description: 'Explore IT and Non-IT job opportunities with QPod Technologies and our clients. Submit your resume for full-time, contract, C2H and C2C roles.',
  },
  {
    id: 'privacy', slug: 'privacy-policy/', nav: null,
    title: 'Privacy Policy | QPod Technologies',
    description: 'How QPod Technologies collects, uses and protects the information you share through this website.',
  },
]
