// Centralized hackathon achievements.
// Optional metadata fields (eventName, date, organizer, team, certificateUrl, prize)
// remain empty until verified and are only rendered when populated.

export const ACHIEVEMENTS = [
  {
    id: 'first-hackathon',
    milestoneLabel: 'First Hackathon',
    project: 'Safar AI',
    badges: [
      {
        label: 'Second Position',
        tone: 'gold',
      },
    ],
    description:
      'Participated in my first hackathon with Safar AI, an AI-powered travel assistant. The experience helped me explore AI-driven development, problem-solving and building practical solutions under time constraints.',
    highlights: [
      'Built an AI travel planning concept with governance & human approval flows',
      'Collaborated rapidly from ideation to pitch under hackathon deadlines',
    ],
    liveUrl: 'https://ananyaa1236.github.io/SafarAI1/',
    // Editable optional fields (populate only with verified details)
    eventName: '',
    date: '',
    organizer: '',
    team: '',
    certificateUrl: '',
    prize: '',
  },
  {
    id: 'second-hackathon',
    milestoneLabel: 'Second Hackathon',
    project: 'NeedNest',
    badges: [
      {
        label: 'Second Position — Theme-wise Evaluation',
        tone: 'gold',
      },
      {
        label: 'Top 5 — Overall Ranking',
        tone: 'lavender',
      },
    ],
    description:
      'Developed NeedNest during my second hackathon, where the project secured second position in theme-wise evaluation and ranked among the overall top five teams.',
    highlights: [
      'Translated a theme-specific problem statement into a working web solution',
      'Earned dual recognition in both theme-wise and overall rankings',
    ],
    liveUrl: null,
    // Editable optional fields (populate only with verified details)
    eventName: '',
    date: '',
    organizer: '',
    team: '',
    certificateUrl: '',
    prize: '',
  },
];
