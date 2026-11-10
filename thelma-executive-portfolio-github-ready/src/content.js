// Every fact on the page comes from Thelma's CV (public/Thelma_Agnes_Peter_CV_ATS.pdf).
// Wrap a phrase in **double asterisks** to set it in bold.

export const PROFILE = {
  name: 'Thelma Agnes Peter',
  title: 'Business & Research Analyst',
  email: 'thelmaagnespeter@gmail.com',
  linkedin: 'https://linkedin.com/in/thelma-agnes',
  linkedinLabel: 'linkedin.com/in/thelma-agnes',
  cv: './Thelma_Agnes_Peter_CV_ATS.pdf',
  cvFile: 'Thelma_Agnes_Peter_CV_ATS.pdf',
  location: 'Chennai, India',
  relocation: 'anywhere in India',
};

export const NAV = [
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Education', href: '#education' },
  { label: 'Beyond work', href: '#beyond' },
  { label: 'Contact', href: '#contact' },
];

export const GLANCE = [
  { term: 'Role', detail: 'Business & Research Analyst' },
  { term: 'Experience', detail: '3 years · KLA, Stellantis, Bible Tours' },
  { term: 'Toolkit', detail: 'Excel, SQL, Python, Power BI, Tableau, ServiceNow' },
  { term: 'Education', detail: 'B.Tech, Computer Science & Business Systems · 8.91 / 10' },
  { term: 'Based in', detail: 'Chennai · open to relocation anywhere in India' },
  { term: 'Languages', detail: 'English, Hindi, Tamil' },
];

export const IMPACT = [
  { value: '15%', label: 'less downtime across 500+ IT assets', source: 'Stellantis' },
  { value: '30%', label: 'team-efficiency gain from monthly performance reporting', source: 'Stellantis' },
  { value: '15+', label: 'vendor, hotel and transport partners coordinated against SLAs', source: 'Bible Tours' },
  { value: '9+', label: 'Model UN awards for press photojournalism', source: 'Chennai & Bangalore' },
];

export const EXPERIENCE = [
  {
    company: 'Bible Tours',
    descriptor: 'Travel company',
    location: 'Chennai, India',
    period: 'Mar 2025 – Present',
    current: true,
    roles: [
      {
        title: 'Operations Executive, Client & Order Management',
        points: [
          'Own client disputes end to end: logging, root-cause analysis, vendor liaison, escalation and closure.',
          'Coordinate **15+ vendor, hotel and transport partners**, tracking SLA metrics and KPIs against targets.',
          'Resolve client and partner queries across email, phone and live chat within SLA, and manage orders through to delivery.',
        ],
        tags: ['Root-cause analysis', 'KPI / SLA tracking', 'Vendor liaison', 'Client communication'],
      },
    ],
  },
  {
    company: 'KLA',
    descriptor: 'Global semiconductor equipment company',
    location: 'Chennai, India',
    period: 'Oct 2024 – Mar 2025',
    roles: [
      {
        title: 'Automation & Business Process Analyst, IT Process Automation',
        points: [
          'Analysed business requirements and translated them into **ServiceNow and Resolve automation workflows** for first-level support of system interface errors, reducing manual effort.',
          'Built **SQL and Python dashboards** to analyse operational trends, then turned the findings into process-improvement recommendations that raised service efficiency and issue turnaround.',
        ],
        tags: ['Requirements analysis', 'ServiceNow', 'Resolve', 'SQL', 'Python'],
      },
    ],
  },
  {
    company: 'Stellantis',
    descriptor: 'Global automotive group',
    location: 'Chennai, India',
    period: 'Jun 2023 – Jun 2024',
    roles: [
      {
        title: 'Asset Manager, IT Infrastructure',
        period: 'Jan 2024 – Jun 2024',
        points: [
          'Reduced downtime by **15% across 500+ IT assets** by owning issue tracking and resolution with cross-functional teams.',
          'Delivered **10+ performance reports a month**, improving team efficiency by **30%**.',
        ],
        tags: ['Site24x7', 'Applications Manager', 'OpManager', 'Performance reporting'],
      },
      {
        title: 'Market Research Analyst',
        period: 'Jun 2023 – Sep 2023',
        points: [
          'Analysed 100+ qualitative and quantitative data points in **Power BI and Excel dashboards** to give leadership data-driven recommendations.',
          'Ran competitive-landscape and benchmarking analysis, presented to leadership as storyboarded decks.',
        ],
        tags: ['Power BI', 'Excel', 'Benchmarking', 'Storyboarded decks'],
      },
    ],
  },
];

export const CAPABILITIES = [
  {
    title: 'Requirements & process analysis',
    description:
      'Working with business and technical teams to pin down what is needed, document it and turn it into a process that runs with less manual effort.',
    proofSource: 'KLA',
    proof: 'Business requirements translated into ServiceNow and Resolve automation workflows.',
  },
  {
    title: 'Data analysis & reporting',
    description:
      'Bringing qualitative and quantitative data together in dashboards and reports that end in a recommendation, not just a chart.',
    proofSource: 'Stellantis',
    proof: '10+ performance reports a month and leadership dashboards in Power BI and Excel.',
  },
  {
    title: 'Operations & stakeholder management',
    description:
      'Keeping clients, vendors and cross-functional teams moving against agreed SLAs, and seeing issues through to closure.',
    proofSource: 'Bible Tours',
    proof: '15+ partners coordinated, with disputes owned from logging to closure.',
  },
];

export const TOOLKIT = [
  { group: 'Analysis & BI', items: ['Advanced Excel', 'SQL', 'Python', 'Power BI', 'Tableau'] },
  { group: 'Automation & ITSM', items: ['ServiceNow', 'Resolve'] },
  { group: 'Monitoring', items: ['Site24x7', 'OpManager', 'Applications Manager'] },
  { group: 'Communication', items: ['PowerPoint', 'Word', 'Storyboarded decks'] },
  {
    group: 'Methods',
    items: [
      'Requirements analysis',
      'Process documentation',
      'Root-cause analysis',
      'KPI / SLA tracking',
      'Market research',
      'Benchmarking',
      'Data visualisation',
      'Stakeholder management',
    ],
  },
];

export const PROJECTS = [
  {
    title: 'Loan data dashboard',
    tool: 'Power BI',
    description: 'An interactive dashboard tracking 10+ loan metrics in one view.',
  },
  {
    title: 'Employee performance & HR analytics',
    tool: 'Tableau',
    description: 'An analytics dashboard exploring employee performance and HR data.',
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Business Systems',
  school: 'SRM Institute of Science and Technology',
  place: 'Chennai, India',
  period: '2020 – 2024',
  gpa: '8.91 / 10',
  courses: [
    { name: 'Operations Research', grade: 'A+' },
    { name: 'IT Project Management', grade: 'A+' },
    { name: 'Service Operations Management', grade: 'O' },
    { name: 'Business Analytics' },
  ],
};

export const CERTIFICATIONS = [
  { name: 'AI-Powered Business Analyst Professional', issuer: 'IIBA' },
  { name: 'Data Analyst Certification', issuer: 'Besant Technologies', year: '2024' },
  { name: 'Product & App Management Workshop', issuer: 'IIT Madras', year: '2023' },
  { name: 'Python Programming', issuer: 'FITA Academy', year: '2022' },
  { name: 'NCC ‘A’ Certificate (A++)', issuer: 'National Cadet Corps' },
];

export const LANGUAGES = {
  fluent: ['English', 'Hindi', 'Tamil'],
  additional: ['Malayalam', 'French'],
};

export const AWARDS = [
  { title: 'Best International Press Photojournalist', where: 'SSN University MUN', year: '2023' },
  { title: 'Honorable Mention', where: 'Christ University MUN', year: '2022' },
];

export const LEADERSHIP = [
  { period: '2021–22', role: 'Head of Administration', org: 'Camogenics' },
  { period: '2022–23', role: 'Secretary', org: 'Camogenics', also: 'Vice President, Department of CSE' },
  { period: '2023–24', role: 'Vice President', org: 'Camogenics' },
];
