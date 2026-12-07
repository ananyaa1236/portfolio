// Centralized skills configuration — edit categories or items freely.
// Intentionally omits arbitrary percentages or progress bars.

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for problem solving and application logic',
    icon: 'Terminal',
    items: [
      { name: 'Python', icon: 'Braces' },
      { name: 'JavaScript', icon: 'FileCode2' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Building responsive, accessible interfaces for the web',
    icon: 'Layout',
    items: [
      { name: 'HTML', icon: 'Code' },
      { name: 'CSS', icon: 'Palette' },
      { name: 'React', icon: 'Atom' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Version control, collaboration, and daily engineering workflow',
    icon: 'Wrench',
    items: [
      { name: 'Git', icon: 'GitBranch' },
      { name: 'GitHub', icon: 'Github' },
      { name: 'VS Code', icon: 'MonitorCode' },
    ],
  },
  {
    id: 'interests',
    title: 'Areas of Interest',
    subtitle: 'Domains I am actively studying and building projects around',
    icon: 'Cpu',
    items: [
      { name: 'Artificial Intelligence', icon: 'Sparkles' },
      { name: 'Machine Learning', icon: 'BrainCircuit' },
      { name: 'Web Development', icon: 'Globe' },
      { name: 'Software Engineering', icon: 'Boxes' },
    ],
  },
];
