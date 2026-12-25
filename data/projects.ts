export type Project = { id: string; number: string; title: string; subtitle: string; short: string; tags: string[]; visual: 'skillsync' | 'sanket' | 'web';
  github: string; live?: string; image?: string; overview: string; problem: string; solution: string; technology: string; result: string };
// Only resume-backed facts. Repo URLs are not in the resume, so `github` points at the GitHub profile: swap in repo links when you have them.
const gh = 'https://github.com/Aahaan14';
export const projects: Project[] = [
  { id: 'skillsync', number: '01', title: 'SkillSync', subtitle: 'AI-powered skill / career matching', visual: 'skillsync',
    short: 'Built as a portfolio project using a full-stack web application approach, with GitHub-based development and environment configuration.',
    tags: ['Full-stack web app', 'GitHub'], github: gh,
    overview: 'An AI-powered skill / career matching project built as a portfolio project.',
    problem: 'Add a short problem statement.', solution: 'A full-stack web application approach, with GitHub-based development and environment configuration.',
    technology: 'Add the stack you used.', result: 'Add an outcome.' },
  { id: 'sanket', number: '02', title: 'SANKET', subtitle: 'Network-Aware Railway ETA Engine', visual: 'sanket',
    short: 'A railway ETA prediction system that forecasts train delays section-by-section using real-time train position, headway, platform availability, and speed restrictions.',
    tags: ['Dynamic ETA updates', 'Network-level delay propagation'], github: gh,
    overview: 'A network-aware railway ETA engine.',
    problem: 'Forecasting train delays section by section across a railway network.',
    solution: 'Uses real-time train position, headway, platform availability and speed restrictions to forecast delays. Provides dynamic ETA updates and network-level delay propagation.',
    technology: 'Add the stack you used.', result: 'Add an outcome.' },
  { id: 'web-development', number: '03', title: 'Web Development', subtitle: 'Front-end websites and interfaces', visual: 'web',
    short: 'Front-end websites and interfaces using HTML, CSS, JavaScript and modern web-development tools.',
    tags: ['HTML', 'CSS', 'JavaScript'], github: gh,
    overview: 'Front-end websites and interfaces.', problem: 'Add a short problem statement.',
    solution: 'Built with HTML, CSS, JavaScript and modern web-development tools.', technology: 'HTML, CSS, JavaScript.', result: 'Add an outcome.' },
];
