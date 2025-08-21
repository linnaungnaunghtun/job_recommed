export interface Career {
  id: string;
  title: string;
  category: 'tech' | 'business' | 'creative' | 'finance';
  description: string;
  keySkills: {
    technical: string[];
    soft: string[];
  };
  education: string;
  icon: string;
  averageSalary: string;
  jobGrowth: string;
  topCompanies: string[];
}


export const careers: Career[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    category: 'tech',
    description: 'Software developers design, create, and maintain computer programs and applications that solve specific problems or fulfill user needs. They consult with stakeholders to gather requirements, design software architecture, write clean and functional code, conduct testing and debugging, and deploy applications for end-user access. Their work encompasses everything from desktop applications and mobile apps to web platforms and cybersecurity tools.',
    keySkills: {
      technical: [
        'Proficiency in multiple programming languages (Java, C++, Python, JavaScript)',
        'Understanding of databases, data structures, and algorithms',
        'Knowledge of web technologies (HTML, CSS, frameworks)',
        'Experience with IDEs, version control tools (Git, SVN), and development methodologies',
        'Software testing and debugging capabilities'
      ],
      soft: [
        'Excellent problem-solving and analytical thinking',
        'Strong attention to detail and time management',
        'Effective communication and collaboration skills',
        'Ability to work under pressure and adapt to new technologies quickly'
      ]
    },
    education: 'A bachelor\'s degree in Computer Science, Software Engineering, or a related field is the traditional path. Some alternatives include associate degrees in computer-related fields or intensive coding bootcamps, though a bachelor\'s degree is preferred by most employers. Advanced degrees or industry certifications can provide additional competitive advantages.',
    icon: 'Code',
    averageSalary: '850,000 MMK - 1,300,000 MMK',
    jobGrowth: '25%',
    topCompanies: ['Google', 'Microsoft', 'Apple', 'Amazon', 'Meta']
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'tech',
    description: 'Data scientists leverage advanced statistical methods, machine learning algorithms, and technology to provide actionable intelligence that drives strategic business decisions. They gather and clean data, conduct exploratory analysis, develop predictive models, create visualizations, and collaborate with various teams to integrate insights into business strategies.',
    keySkills: {
      technical: [
        'Proficiency in programming languages (Python, R, SQL, SAS)',
        'Machine learning and statistical analysis expertise',
        'Data visualization and feature engineering capabilities',
        'Knowledge of big data tools and cloud computing platforms',
        'Understanding of linear algebra, calculus, and statistical methods'
      ],
      soft: [
        'Strong analytical and critical thinking abilities',
        'Excellent communication skills for presenting findings',
        'Data intuition and business acumen',
        'Problem-solving and domain expertise'
      ]
    },
    education: 'Typically requires a bachelor\'s or master\'s degree in data science, computer science, statistics, mathematics, or a related field. Many positions prefer advanced degrees, and professional certifications such as Certified Analytics Professional (CAP) or Microsoft Certified Azure Data Scientist Associate can be beneficial.',
    icon: 'BarChart3',
      averageSalary: '950,000 MMK - 1,500,000 MMK',
    jobGrowth: '35%',
    topCompanies: ['Netflix', 'Uber', 'Airbnb', 'Tesla', 'LinkedIn']
  },
  {
    id: 'cybersecurity-specialist',
    title: 'Cybersecurity Specialist',
    category: 'tech',
    description: 'Cybersecurity specialists protect computer systems, networks, and data from unauthorized access, theft, or damage. They assess and manage risks, design and implement security measures, monitor for security breaches, investigate incidents, develop security policies, and provide training programs for employees.',
    keySkills: {
      technical: [
        'Expertise in network security, firewalls, and intrusion detection systems',
        'Knowledge of vulnerability assessment and incident response',
        'Understanding of cryptography and risk management frameworks',
        'Proficiency in security controls and auditing practices',
        'Experience with threat hunting and intelligence analysis'
      ],
      soft: [
        'Strong analytical and problem-solving abilities',
        'Excellent communication skills for training and coaching',
        'Ability to work under pressure during emergencies',
        'Adaptability to evolving threats and technologies'
      ]
    },
    education: 'Generally requires a bachelor\'s or associate\'s degree in computer science, computer engineering, network engineering, or information security. Industry certifications like Security+, CISSP, or Certified Ethical Hacker are highly valued. Some positions may accept candidates with related degrees and relevant work experience.',
    icon: 'Shield',
    averageSalary: '750,000 MMK - 1,200,000 MMK',
    jobGrowth: '33%',
    topCompanies: ['CrowdStrike', 'Palo Alto Networks', 'FireEye', 'Symantec', 'Check Point']
  },
  {
    id: 'network-engineer',
    title: 'Network Engineer',
    category: 'tech',
    description: 'Network engineers design, implement, and maintain computer networks and computing environments that support wireless services, data, video, and voice communications. They troubleshoot network issues, monitor performance, coordinate access control, and ensure network security across various network types including LAN, WAN, WLAN, and VoIP systems.',
    keySkills: {
      technical: [
        'Deep understanding of networking fundamentals (TCP/IP, routing, switching)',
        'Knowledge of network infrastructure technologies (routers, switches, firewalls)',
        'Experience with network monitoring tools and automation scripting',
        'Cloud computing and cybersecurity knowledge',
        'Proficiency in wireless technologies and network design'
      ],
      soft: [
        'Strong problem-solving and troubleshooting abilities',
        'Excellent communication and project management skills',
        'Continuous learning mindset for evolving technologies'
      ]
    },
    education: 'A bachelor\'s degree in computer science, information technology, network engineering, or related field is typically required. Industry certifications such as CCNA, CCNP, CompTIA Network+, or CISSP are highly valuable and often preferred by employers.',
    icon: 'Network',
    averageSalary: '700,000 MMK - 1,100,000 MMK',
    jobGrowth: '6%',
    topCompanies: ['Cisco', 'Juniper Networks', 'IBM', 'HPE', 'VMware']
  },
  {
    id: 'hr-manager',
    title: 'HR Manager',
    category: 'business',
    description: 'HR managers oversee human resources departments and manage all aspects of employee relations, from recruitment and hiring to performance management and strategic planning. They develop HR policies, ensure compliance with labor laws, facilitate performance evaluations, manage compensation and benefits, and foster positive workplace culture.',
    keySkills: {
      technical: [
        'Knowledge of employment law and compliance requirements',
        'Experience with HR information systems and analytics',
        'Understanding of compensation and benefits administration',
        'Proficiency in recruitment and talent management strategies'
      ],
      soft: [
        'Strategic thinking and business acumen',
        'Exceptional leadership and communication abilities',
        'Strong analytical and problem-solving skills',
        'Cultural development and ethics management',
        'Adaptability and change management capabilities'
      ]
    },
    education: 'Typically requires at least a bachelor\'s degree in human resources, business administration, or a related field. Many positions prefer candidates with Master\'s degrees or HR certifications such as SHRM-CP or PHR.',
    icon: 'Users',
    averageSalary: '650,000 MMK - 1,050,000 MMK',
    jobGrowth: '7%',
    topCompanies: ['Workday', 'ADP', 'Deloitte', 'PwC', 'KPMG']
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur',
    category: 'business',
    description: 'Entrepreneurs identify business opportunities and create new ventures to address market needs. They develop business plans, secure funding, manage operations, lead teams, and adapt to market changes while taking calculated risks to achieve business growth and innovation.',
    keySkills: {
      technical: [
        'Business planning and financial management',
        'Market research and analysis capabilities',
        'Understanding of legal requirements and regulations',
        'Digital marketing and technology proficiency',
        'Cash flow management and budgeting'
      ],
      soft: [
        'Innovation and creativity',
        'Leadership and people management',
        'Communication and negotiation abilities',
        'Risk assessment and decision-making',
        'Adaptability and resilience'
      ]
    },
    education: 'While not required, most entrepreneurs benefit from a business bachelor\'s degree or specialized entrepreneurship education. MBA programs in entrepreneurship provide valuable administration skills, though some successful entrepreneurs have succeeded without formal business education.',
    icon: 'Rocket',
    averageSalary: 'Variable (300,000 MMK - 500,000 MMK)',
    jobGrowth: '8%',
    topCompanies: ['Y Combinator', 'Techstars', 'Sequoia Capital', '500 Startups', 'Andreessen Horowitz']
  },
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    category: 'business',
    description: 'Marketing managers plan, develop, and direct comprehensive marketing strategies to drive sales and brand awareness. They oversee social media accounts, implement SEO strategies, coordinate advertising campaigns, analyze customer feedback, research market trends, and manage marketing budgets and teams.',
    keySkills: {
      technical: [
        'Proficiency in digital marketing tools (Google Analytics, HubSpot, SEMrush)',
        'Understanding of SEO, SEM, and social media marketing',
        'Data analysis and marketing automation experience',
        'Content creation and copywriting abilities'
      ],
      soft: [
        'Excellent organizational and planning skills',
        'Creative and innovative thinking',
        'Strong verbal and written communication',
        'Leadership and team management capabilities',
        'Adaptability and problem-solving skills'
      ]
    },
    education: 'Requires a bachelor\'s degree in Marketing, Business, Communications, or related field. Master\'s degree is preferred for senior positions, along with 4+ years of marketing experience with at least 1-2 years in management roles.',
    icon: 'Megaphone',
    averageSalary: '600,000 MMK - 950,000 MMK',
    jobGrowth: '10%',
    topCompanies: ['P&G', 'Unilever', 'Coca-Cola', 'Nike', 'Google']
  },
  {
    id: 'finance-analyst',
    title: 'Finance Analyst',
    category: 'finance',
    description: 'Financial analysts assess companies\' financial situations and provide strategic solutions to help organizations reach their financial goals. They gather and analyze financial data, create business models, generate financial statements, track market fluctuations, and make investment recommendations.',
    keySkills: {
      technical: [
        'Excellent mathematical and analytical abilities',
        'Proficiency in financial modeling and forecasting',
        'Knowledge of financial markets and investment analysis',
        'Expertise in spreadsheet design and financial software',
        'Understanding of statistical analysis and data interpretation'
      ],
      soft: [
        'Strong communication and interpersonal skills',
        'Time management and deadline management',
        'Critical thinking and problem-solving',
        'Attention to detail and analytical mindset'
      ]
    },
    education: 'Typically requires a bachelor\'s degree in finance, accounting, economics, business, or related fields. Advanced degrees or certifications like CFA can provide significant career advantages. Some analysts begin working after graduation while others gain industry experience first.',
    icon: 'DollarSign',
    averageSalary: '550,000 MMK - 850,000 MMK',
    jobGrowth: '6%',
    topCompanies: ['Goldman Sachs', 'JP Morgan', 'Morgan Stanley', 'BlackRock', 'Vanguard']
  },
  {
    id: 'project-manager',
    title: 'Project Manager',
    category: 'business',
    description: 'Project managers oversee the entire project lifecycle from initiation through planning, execution, monitoring, to closure. They define project scope, create detailed plans, build and lead teams, manage risks, maintain communication channels, and ensure deliverables meet quality standards within defined deadlines and budgets.',
    keySkills: {
      technical: [
        'Proficiency in project management software and methodologies',
        'Understanding of budgeting and resource allocation',
        'Knowledge of risk management and quality assurance',
        'Experience with scheduling and task management tools'
      ],
      soft: [
        'Excellent leadership and communication abilities',
        'Strong problem-solving and adaptability skills',
        'Negotiation and conflict resolution capabilities',
        'Strategic planning and organizational skills'
      ]
    },
    education: 'Most positions require at least a bachelor\'s degree, often in business, management, or a field related to the project area. Professional certifications like PMP, CAPM, or Scrum Master are highly valued and can significantly enhance career prospects.',
    icon: 'FolderKanban',
    averageSalary: '700,000 MMK - 1,100,000 MMK',
    jobGrowth: '7%',
    topCompanies: ['Accenture', 'IBM', 'Deloitte', 'McKinsey', 'BCG']
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    category: 'business',
    description: 'Business analysts serve as the bridge between business needs and technological solutions. They analyze existing processes, identify inefficiencies, gather requirements from stakeholders, create process models, and propose improvements to optimize organizational performance.',
    keySkills: {
      technical: [
        'Requirements elicitation and analysis expertise',
        'Process modeling and data analysis capabilities',
        'Proficiency in analytics software and tools',
        'Understanding of system analysis and solution design',
        'Knowledge of business intelligence and databases'
      ],
      soft: [
        'Excellent communication and active listening',
        'Critical thinking and problem-solving abilities',
        'Business acumen and strategic thinking',
        'Stakeholder management and teamwork'
      ]
    },
    education: 'Most employers expect a bachelor\'s degree in business administration, computer science, economics, or related numeracy fields. MBA or IIBA certifications (ECBA, CBAP) can provide additional competitive advantages.',
    icon: 'TrendingUp',
    averageSalary: '650,000 MMK - 1,000,000 MMK',
    jobGrowth: '14%',
    topCompanies: ['Accenture', 'Capgemini', 'IBM', 'Deloitte', 'PwC']
  },
  {
    id: 'tech-consultant',
    title: 'Tech Consultant',
    category: 'tech',
    description: 'Technology consultants assess organizations\' technological needs and provide expert advice for improvements. They analyze client requirements, design and implement technical solutions, provide ongoing support and training, and help businesses leverage technology to achieve their strategic objectives.',
    keySkills: {
      technical: [
        'Extensive knowledge of IT systems, software, and hardware',
        'Proficiency in cloud computing, cybersecurity, and database management',
        'Experience with programming, web design, and network configuration',
        'Understanding of software development and system integration'
      ],
      soft: [
        'Excellent communication and presentation abilities',
        'Strong project management and leadership skills',
        'Problem-solving and analytical thinking',
        'Adaptability and continuous learning mindset'
      ]
    },
    education: 'Requires at least a bachelor\'s degree in computer science, information technology, or related field. Industry certifications in relevant technologies and extensive professional experience are crucial for credibility in this field.',
    icon: 'Settings',
    averageSalary: '800,000 MMK - 1,250,000 MMK',
    jobGrowth: '11%',
    topCompanies: ['Accenture', 'IBM', 'Deloitte', 'McKinsey', 'EY']
  }
];

export const getCareersByCategory = (category: string) => {
  return careers.filter(career => career.category === category);
};

export const getCareerById = (id: string) => {
  return careers.find(career => career.id === id);
};