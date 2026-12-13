import type { ComponentType } from 'react';
import { MegaphoneIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { caseStudyById, type CaseStudy } from './case-studies';

export interface Talk {
  id: string;
  kind: 'Talk' | 'Teaching';
  /** Only a date a source states. Empty when no file has it. */
  when: string;
  title: string;
  event: string;
  summary: string;
  /** Site article that reports it. */
  articleId: string;
  /** Case study with the engineering behind the talk. */
  caseStudyId?: string;
  icon: ComponentType<{ className?: string }>;
}

/**
 * Talks and teaching, in the same words as the main resume
 * (see docs/CONTENT_GUIDE.md). Each one links to its article on this site.
 */
export const TALKS: readonly Talk[] = [
  {
    id: 'sharif-job-fair',
    kind: 'Talk',
    when: 'November 2024',
    title: "Cafe Bazaar's update service architecture",
    event: 'Sharif University Job Fair',
    summary: 'How Cafe Bazaar finds the app version that will run on the phone asking for it.',
    articleId: 'bazaar-update-service-challenges',
    caseStudyId: 'rps-architecture',
    icon: MegaphoneIcon,
  },
  {
    id: 'software-freedom-day',
    kind: 'Talk',
    when: '2023',
    title: 'Governance Models for Open Source Projects',
    event: 'Software Freedom Day, Mashhad',
    summary: 'How open-source projects decide who can approve a change, and where a contributor can raise a disagreement.',
    articleId: 'software-freedom-day-mashhad',
    icon: MegaphoneIcon,
  },
  {
    id: 'quera-bootcamps',
    kind: 'Teaching',
    when: '2024',
    title: 'Teaching Django and Go at Quera',
    event: "Quera bootcamps, as a Cafe Bazaar instructor",
    summary: 'The Go course covered language fundamentals, testing and concurrency. The Django course focused on working with network infrastructure.',
    articleId: 'teaching-golang-python-bootcamps',
    icon: UserGroupIcon,
  },
];

export function talkForArticle(articleId: string): Talk | undefined {
  return TALKS.find((talk) => talk.articleId === articleId);
}

export function talkCaseStudy(talk: Talk): CaseStudy | undefined {
  return talk.caseStudyId ? caseStudyById(talk.caseStudyId) : undefined;
}
