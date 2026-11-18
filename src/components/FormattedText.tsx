import React from 'react';

interface FormattedTextProps {
  /** Raw text content (which may contain \n, *bold*, #hashtags) */
  text?: string | null;
  /** Additional CSS classes (e.g. text color, sizing, line-clamp) */
  className?: string;
  /** HTML wrapper element: 'div' (default), 'p', or 'span' */
  as?: 'div' | 'p' | 'span';
}

/**
 * Parses inline formatting:
 * 1. *bold* -> <strong>
 * 2. #hashtag -> styled maroon/gold badge
 * 3. Preserves all line breaks (\n and \n\n) via CSS whitespace-pre-line
 */
function parseFormattedInline(content: string): React.ReactNode[] {
  // Regex matching either:
  // 1. (prefix space/start of line)(#hashtag)
  // 2. *bold text*
  const regex = /(^|\s)(#[a-zA-Z0-9_\u0B80-\u0BFF]+)|\*([^*\n]+)\*/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(content)) !== null) {
    // Append plain text prior to match
    if (match.index > lastIndex) {
      nodes.push(content.slice(lastIndex, match.index));
    }

    if (match[2]) {
      // Group 1 is the preceding space (if any), Group 2 is the #hashtag
      if (match[1]) {
        nodes.push(match[1]);
      }
      const hashtag = match[2];
      nodes.push(
        <span
          key={`tag-${match.index}`}
          className="inline-flex items-center px-2 py-0.5 mx-0.5 rounded-md bg-amber-50 text-[#800020] font-semibold text-[0.85em] border border-amber-200/90 shadow-2xs"
        >
          {hashtag}
        </span>
      );
    } else if (match[3]) {
      // Group 3 is *bold* content
      nodes.push(
        <strong
          key={`bold-${match.index}`}
          className="font-bold text-slate-900"
        >
          {match[3]}
        </strong>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    nodes.push(content.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [content];
}

/**
 * Strips WhatsApp/social-media wrapping or inline asterisks (*text* -> text)
 * so card titles, headings, and browser <title> tags display cleanly.
 */
export function cleanTitle(text?: string | null): string {
  if (!text) return '';
  return text
    .replace(/\*+/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

/**
 * Strips formatting asterisks and collapses newlines/whitespace into a single clean string
 * so CSS line-clamp-3 works reliably across browsers without premature line breaks.
 */
export function cleanExcerpt(text?: string | null): string {
  if (!text) return '';
  return text
    .replace(/\*+/g, '')
    .replace(/(\r\n|\n|\r)+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function FormattedText({
  text,
  className = '',
  as: Component = 'div',
}: FormattedTextProps) {
  if (!text || !text.trim()) {
    return null;
  }

  const parsed = parseFormattedInline(text);

  return (
    <Component className={`whitespace-pre-line leading-relaxed ${className}`}>
      {parsed}
    </Component>
  );
}
