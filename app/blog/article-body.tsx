import Link from 'next/link';
import styles from './article-figure.module.css';

const linkClassName = 'font-medium text-primary-700 underline underline-offset-4 hover:text-primary-800';

function renderInline(line: string) {
  return line.split(/(`[^`\n]+`|\[[^\]\n]+\]\((?:https:\/\/|\/blog\/)[^\s)]+\))/g).map((part, index) => {
    if (index % 2 === 1 && part.startsWith('`')) {
      return <code key={index} className="rounded bg-neutral-100 px-1 font-mono text-[0.9em]">{part.slice(1, -1)}</code>;
    }

    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;

    const [, label, href] = match;
    if (!href) return part;

    return href.startsWith('/blog/') ? (
      <Link key={index} prefetch={false} href={href} className={linkClassName}>{label}</Link>
    ) : (
      <a key={index} href={href} className={linkClassName}>{label}</a>
    );
  });
}

function tableCells(row: string) {
  return row.split('|').slice(1, -1).map((cell) => cell.trim());
}

function ArticleDiagram({ kind, caption }: { kind: 'build-branch' | 'x86-decision'; caption: string }) {
  const buildDiagram = kind === 'build-branch';
  const titleId = `${kind}-title`;
  const descriptionId = `${kind}-description`;

  return (
    <figure className={`${styles.figure} ${styles.diagram}`}>
      <figcaption>{caption}</figcaption>
      <svg
        className={styles.diagramSvg}
        viewBox={buildDiagram ? '0 0 300 340' : '0 0 300 350'}
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <title id={titleId}>{buildDiagram ? 'One build step moves outside its condition' : 'How I weighed full x86 support'}</title>
        <desc id={descriptionId}>
          {buildDiagram
            ? 'In this example, both steps run when the condition is true. After the edit, the second step also runs when the condition is false.'
            : 'My phone was one example. User statistics showed too few x86 devices to justify the cost of full support.'}
        </desc>
        {buildDiagram ? (
          <g>
            <rect className={styles.panel} x="10" y="10" width="280" height="145" rx="10" />
            <text className={styles.heading} x="24" y="38">Before</text>
            <text className={styles.code} x="24" y="65">if condition:</text>
            <text className={styles.code} x="48" y="85">first step</text>
            <text className={styles.code} x="48" y="105">second step</text>
            <text className={styles.note} x="24" y="132">Condition false? Skip both steps.</text>
            <path className={styles.arrow} d="M150 163v17m-7-8 7 8 7-8" />
            <rect className={styles.panel} x="10" y="192" width="280" height="138" rx="10" />
            <text className={styles.heading} x="24" y="220">After one tab moves</text>
            <text className={styles.code} x="24" y="246">if condition:</text>
            <text className={styles.code} x="48" y="266">first step</text>
            <text className={styles.code} x="24" y="286">second step</text>
            <text className={styles.note} x="24" y="313">Condition false? Run the second.</text>
          </g>
        ) : (
          <g>
            <rect className={styles.panel} x="10" y="10" width="280" height="88" rx="10" />
            <text className={styles.heading} x="24" y="38">My sample</text>
            <text className={styles.label} x="24" y="72">One x86 phone</text>
            <path className={styles.arrow} d="M150 105v17m-7-8 7 8 7-8" />
            <rect className={styles.panel} x="10" y="134" width="280" height="88" rx="10" />
            <text className={styles.heading} x="24" y="162">User statistics</text>
            <text className={styles.label} x="24" y="196">Few users had x86 devices</text>
            <path className={styles.arrow} d="M150 229v17m-7-8 7 8 7-8" />
            <rect className={styles.panel} x="10" y="258" width="280" height="82" rx="10" />
            <text className={styles.heading} x="24" y="286">Support decision</text>
            <text className={styles.label} x="24" y="318">Too few to justify full support</text>
          </g>
        )}
      </svg>
    </figure>
  );
}

export function ArticleBody({ content }: { content: string }) {
  const blocks = content.trim()
    .split(/(^```[^\n]*\n[\s\S]*?^```[ \t]*$)/m)
    .flatMap((section, index) => index % 2 === 1 ? [section] : section.trim().split(/\n\n+/))
    .filter(Boolean);

  return (
    <div className="space-y-5 text-base leading-7 text-neutral-800 sm:text-lg sm:leading-8">
      {blocks.map((block, index) => {
        if (block.startsWith('```')) {
          const [fence, ...lines] = block.split('\n');
          const language = fence?.slice(3).trim();
          return (
            <pre key={index} className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm leading-6 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100">
              <code className={language ? `language-${language}` : undefined}>
                {lines.slice(0, -1).join('\n')}
              </code>
            </pre>
          );
        }

        if (block.startsWith('## ')) {
          return (
            <h2 key={index} className="pt-4 text-2xl font-semibold text-neutral-900 sm:text-3xl">
              {block.slice(3)}
            </h2>
          );
        }

        const lines = block.split('\n');
        if (lines.length === 2 && lines[0]?.startsWith('Figure: ')) {
          const caption = lines[0].slice(8);
          if (lines[1] === 'Diagram: build-branch') return <ArticleDiagram key={index} kind="build-branch" caption={caption} />;
          if (lines[1] === 'Diagram: x86-decision') return <ArticleDiagram key={index} kind="x86-decision" caption={caption} />;
        }

        if (lines.every((line) => line.startsWith('- '))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6">
              {lines.map((line, item) => <li key={item}>{renderInline(line.slice(2))}</li>)}
            </ul>
          );
        }

        const [captionLine, header, divider, ...captionRows] = lines;
        const caption = captionLine?.startsWith('Figure: ') ? captionLine.slice(8) : undefined;
        const tableHeader = caption ? header : captionLine;
        const tableDivider = caption ? divider : header;
        const rows = caption ? captionRows : lines.slice(2);
        if (tableHeader?.startsWith('|') && tableDivider?.startsWith('| ---') && rows.length) {
          const TableWrapper = caption ? 'figure' : 'div';
          return (
            <TableWrapper key={index} className={styles.figure}>
              {caption && <figcaption className="border-b border-neutral-200 bg-neutral-50 px-4 py-3 font-semibold text-neutral-900">{caption}</figcaption>}
              <div
                className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-700"
                role="region"
                aria-label={caption ?? 'Article data table'}
                tabIndex={0}
              >
                <table className={`w-full text-left text-sm leading-6 sm:text-base ${tableCells(tableHeader).length > 3 ? 'min-w-[26rem]' : 'min-w-full table-fixed'}`}>
                  <thead className="bg-primary-50 text-neutral-900">
                    <tr>
                      {tableCells(tableHeader).map((cell, column) => (
                        <th key={column} scope="col" className="px-4 py-3 font-semibold">
                          {renderInline(cell)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 bg-white">
                    {rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {tableCells(row).map((cell, column) => column === 0 ? (
                          <th key={column} scope="row" className="px-4 py-3 text-left font-medium">{renderInline(cell)}</th>
                        ) : (
                          <td key={column} className="px-4 py-3 align-top">{renderInline(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableWrapper>
          );
        }

        return <p key={index}>{renderInline(lines.join(' '))}</p>;
      })}
    </div>
  );
}
