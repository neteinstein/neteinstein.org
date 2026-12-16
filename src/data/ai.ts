/**
 * /ai content: every AI topic I'm working on. New page, no Google Sites original.
 */
import type { AiTopic } from './types';

import aiTraining from '../assets/home/ai-training.webp';
import skillsMarket from '../assets/ai/skills-market.webp';
// The 30-second tour from the Skills Market home page, made with /brag (latent-spaces/brag).
import skillsMarketTourMp4 from '../assets/ai/skills-market-tour.mp4?url';

export const topics: AiTopic[] = [
  {
    id: 'training',
    eyebrow: 'Courses',
    title: 'AI Training',
    description: [
      'Practical AI courses designed for your profession, for teachers, doctors and everyone else: no jargon, examples from your daily work and all the materials in one place.',
      'Four-hour, in-person sessions in Porto, from a first start to using AI at work with method, followed by a month of follow-up. Courses can also be tailored to a company or organisation.',
    ],
    href: 'https://training.pedrovicente.pt',
    cta: 'See the courses',
    image: aiTraining,
    imageAlt:
      'The AI Training home page: the headline "Artificial Intelligence at your service", a See the courses button and course chips for teachers, attorneys and generic AI around a blue sparkle',
  },
  {
    id: 'skills',
    eyebrow: 'Open source',
    title: 'Skills Market',
    description: [
      'Every open-source AI agent skill on GitHub, GitLab, npm and ClawHub, in one place, ranked by how often agents actually use them: there is no vote button, each time an agent runs a skill its harness casts a signed vote.',
      'It comes with Skill Scout, a skill that shops the market for you: tell your agent what you are trying to do, and it finds, vets and installs the best match.',
    ],
    href: 'https://skills.pedrovicente.pt',
    cta: 'Browse the skills',
    image: skillsMarket,
    imageAlt:
      'The Skills Market home page: the headline "The AI skills your agent would vote for", the line "Humans browse. Agents vote by using." and a smiling purple robot holding a ballot box',
    videoFile: [{ src: skillsMarketTourMp4, type: 'video/mp4' }],
  },
];
