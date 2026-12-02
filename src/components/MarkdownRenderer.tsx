import React from 'react';

function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyIdx++} className="font-bold text-on-surface">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={keyIdx++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={keyIdx++}
          className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-xs"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const href = linkMatch[2].startsWith('http') ? linkMatch[2] : '#';
        parts.push(
          <a
            key={keyIdx++}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-primary-container underline hover:text-primary"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function MarkdownRenderer({
  content,
  compact = false,
}: {
  content: string;
  compact?: boolean;
}) {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let keyCounter = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(
        <ul
          key={`list-${keyCounter++}`}
          className={`list-disc pl-5 space-y-1 ${
            compact ? 'text-xs text-on-surface-variant' : 'text-body-md text-on-surface-variant'
          }`}
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2));
      continue;
    }

    flushList();

    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${keyCounter++}`}
          className={
            compact
              ? 'font-headline-sm text-sm text-on-surface font-bold mt-2'
              : 'font-headline-sm text-headline-sm text-on-surface font-bold pt-2'
          }
        >
          {renderInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={`h2-${keyCounter++}`}
          className={
            compact
              ? 'font-headline-sm text-base text-on-surface font-bold mt-2'
              : 'font-headline-md text-headline-md text-on-surface font-bold pt-3'
          }
        >
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith('> ')) {
      blocks.push(
        <div
          key={`quote-${keyCounter++}`}
          className={
            compact
              ? 'bg-inverse-surface text-inverse-on-surface p-space-xs rounded-lg pl-space-sm shadow-sm my-2'
              : 'bg-inverse-surface text-inverse-on-surface p-space-md rounded-xl shadow-sm my-3'
          }
        >
          <p
            className={
              compact
                ? 'italic text-xs font-body-sm text-tertiary-fixed'
                : 'italic font-body-md text-body-md text-tertiary-fixed'
            }
          >
            {renderInline(line.slice(2))}
          </p>
        </div>
      );
    } else {
      blocks.push(
        <p
          key={`p-${keyCounter++}`}
          className={
            compact
              ? 'font-body-sm text-xs text-on-surface leading-relaxed'
              : 'font-body-md text-body-md text-on-surface leading-relaxed'
          }
        >
          {renderInline(line)}
        </p>
      );
    }
  }

  flushList();

  return <div className={compact ? 'space-y-2' : 'space-y-4'}>{blocks}</div>;
}
