import Link from 'next/link';
import { Fragment } from 'react';
import { caseStudiesByIds, type CaseStudy } from '@/lib/data/case-studies';

function links(studies: readonly CaseStudy[]) {
  return studies.map((study, index) => (
    <Fragment key={study.id}>
      {index > 0 && ' · '}
      <Link prefetch={false} href={`/portfolio/#${study.id}`} className="text-primary-700 underline underline-offset-4">
        {study.shortTitle}
      </Link>
    </Fragment>
  ));
}

/** A labelled line of links, each one to a case study section. */
export function CaseStudyLinks({ ids, label = 'Case studies' }: { ids: readonly string[]; label?: string }) {
  if (ids.length === 0) return null;
  return (
    <p className="mt-4 text-sm text-neutral-600">
      <span className="font-semibold text-neutral-900">{label}:</span>{' '}
      {links(caseStudiesByIds(ids))}
    </p>
  );
}
