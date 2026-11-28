import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Renders Mekou's answers: paragraphs, "- " lists, **bold** and
 * [links](/path). Only site paths, tel: and mailto: links are turned into
 * links — anything else stays plain text. No HTML is ever injected.
 */

const SAFE_HREF = /^(\/(?!\/)|#|tel:\+?[\d\s.-]+$|mailto:)/;
const INLINE = /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*/g;

function inline(text: string, onNavigate?: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    const [whole, label, href, bold] = match;
    if (bold) {
      out.push(<strong key={index}>{bold}</strong>);
    } else if (label && href && SAFE_HREF.test(href)) {
      const className =
        "font-medium text-ink underline decoration-orange decoration-2 underline-offset-[3px] hover:decoration-orange-deep";
      out.push(
        href.startsWith("/") ? (
          <Link key={index} href={href} className={className} onClick={onNavigate}>
            {label}
          </Link>
        ) : (
          <a key={index} href={href.replace(/\s/g, "")} className={className}>
            {label}
          </a>
        ),
      );
    } else {
      out.push(label ?? whole);
    }
    last = index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function MekouMessage({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="list-disc space-y-1 pl-5 marker:text-orange">
        {list.map((item, i) => (
          <li key={i}>{inline(item, onNavigate)}</li>
        ))}
      </ul>,
    );
    list = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const item = line.match(/^[-•*]\s+(.*)$/);
    if (item) {
      list.push(item[1]);
      continue;
    }
    flush();
    if (line) blocks.push(<p key={`p-${blocks.length}`}>{inline(line, onNavigate)}</p>);
  }
  flush();
  return (
    <div className="space-y-2.5">
      {blocks.map((b, i) => (
        <Fragment key={i}>{b}</Fragment>
      ))}
    </div>
  );
}
