/*
 * ------------------------------------------------------------------
 *  PORTFOLIO CONTENT
 *  Edit this one file to update the text, links and projects on the site.
 *  You don't need to touch the components to change content.
 * ------------------------------------------------------------------
 */

export const profile = {
  name: 'Libisha Gurung',
  role: 'Aspiring QA Engineer',
  headline: 'Aspiring QA Engineer | Ensuring Quality Through Testing.',
  location: 'Kathmandu, Nepal',
  availability: 'Open to QA Internship Opportunities',
  intro:
    'I enjoy finding bugs before users do. I test how applications behave in real scenarios, ' +
    'document what breaks, and help teams ship reliable, smooth user experiences.',

  // Put your resume PDF in the /public folder with this exact name to replace the placeholder.
  resumeUrl: '/Libisha-Gurung-Resume.pdf',
};

// TODO: replace these placeholders with your real details.
export const contact = {
  email: 'your.email@example.com',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
};

export const about = [
  'I am an IT student at King\u2019s College with a strong interest in software quality assurance.',
  'I enjoy understanding how applications work under the hood, identifying defects, and testing ' +
    'different scenarios \u2014 the happy path, the edge cases, and the inputs nobody expects. ' +
    'My goal is to make sure applications are reliable and provide a smooth experience for every user.',
  'I am committed to continuous learning and to building practical QA skills across manual, ' +
    'automation, API and performance testing.',
];

// "icon" must match a key in the ICONS map inside components/Skills.jsx
export const skillGroups = [
  {
    title: 'Manual Testing',
    icon: 'manual',
    skills: [
      'Functional Testing',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'Exploratory Testing',
      'Negative Testing',
      'Test Case Design',
      'Bug Reporting',
    ],
  },
  { title: 'Automation Testing', icon: 'automation', skills: ['Cypress', 'JavaScript'] },
  {
    title: 'API Testing',
    icon: 'api',
    skills: ['Postman', 'REST API Testing', 'API Assertions', 'Status Code Validation'],
  },
  { title: 'Performance Testing', icon: 'performance', skills: ['Apache JMeter', 'Load Testing'] },
  {
    title: 'Other Tools',
    icon: 'tools',
    skills: ['Jira', 'Browser DevTools', 'Git and GitHub', 'Sauce Labs'],
  },
];

/*
 * Projects
 *  - githubUrl / liveUrl: leave as '' to hide the button. Add a URL to show it.
 *  - image: put a screenshot in /public/projects/ and set e.g. '/projects/donut-drool.png'.
 *    Leave as null to show the default illustration.
 */
export const projects = [
  {
    title: 'Donut Drool \u2013 Website Quality Assurance',
    type: 'Manual & Accessibility Testing',
    summary:
      'Manual testing of a real business portfolio website, covering functionality, responsiveness and accessibility.',
    points: [
      'Created positive and negative test scenarios',
      'Tested website functionality and responsiveness',
      'Conducted accessibility testing with VoiceOver',
      'Used Chrome DevTools for network request blocking and JavaScript-disabled testing',
      'Ran Lighthouse accessibility audits',
      'Identified and documented usability and accessibility issues',
    ],
    tech: ['Chrome DevTools', 'Lighthouse', 'VoiceOver'],
    githubUrl: '',
    liveUrl: '',
    liveLabel: 'Visit Site',
    image: null,
  },
  {
    title: 'SauceDemo \u2013 Automation Testing',
    type: 'UI Automation',
    summary:
      'End-to-end automation of the core shopping flow on the SauceDemo practice store.',
    points: [
      'Automated user login and shopping workflows',
      'Tested adding products to the cart and completing checkout',
      'Applied Page Object Model concepts',
    ],
    tech: ['Cypress', 'JavaScript', 'Page Object Model'],
    githubUrl: '',
    liveUrl: 'https://www.saucedemo.com',
    liveLabel: 'App Under Test',
    image: null,
  },
  {
    title: 'API Testing \u2013 Postman',
    type: 'API Testing',
    summary: 'Testing REST API endpoints and validating their responses.',
    points: [
      'Tested REST APIs',
      'Validated HTTP status codes and API responses',
      'Created basic API assertions',
    ],
    tech: ['Postman', 'REST API'],
    githubUrl: '',
    liveUrl: '',
    liveLabel: 'View Collection',
    image: null,
  },
];

// Training timeline. Add a "period" (e.g. 'Jan 2026 \u2013 Mar 2026') if you want dates shown.
export const training = {
  title: 'Quality Assurance Training',
  organization: 'Leapfrog Technology',
  period: '',
  summary: 'Hands-on QA training with practical exposure to the full testing toolkit.',
  modules: [
    { title: 'Manual Testing', detail: 'Test case design, test scenarios and execution' },
    { title: 'API Testing', detail: 'Testing REST APIs using Postman' },
    { title: 'Automation Testing', detail: 'Writing UI tests with Cypress' },
    { title: 'Performance Testing', detail: 'Load testing with Apache JMeter' },
    { title: 'Bug Reporting', detail: 'Logging and tracking defects in Jira' },
    { title: 'Cross-Browser Testing', detail: 'Running tests on Sauce Labs' },
  ],
};

export const education = [
  {
    school: 'King\u2019s College',
    degree: 'Bachelor\u2019s Degree in Information Technology',
    period: 'Expected Graduation: May 2027',
  },
];
