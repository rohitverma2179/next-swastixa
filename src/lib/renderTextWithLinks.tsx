import { Link } from "@/lib/router";

/** Strips {{link:label|target}} syntax down to plain text for JSON-LD and metadata. */
export function stripLinkTokens(text: string): string {
  if (!text) return "";
  return text.replace(/\{\{link:([^|]+)\|[^}]+\}\}/g, "$1");
}

function resolveLinkTarget(rawTarget: string): { isExternal: boolean; href: string } {
  const target = rawTarget.trim();
  if (target.startsWith("https://swastixa.com")) {
    const path = target.slice("https://swastixa.com".length);
    return { isExternal: false, href: path.startsWith("/") ? path : `/${path}` };
  }
  if (target.startsWith("http://") || target.startsWith("https://")) {
    return { isExternal: true, href: target };
  }
  if (target.startsWith("/")) {
    return { isExternal: false, href: target };
  }
  return { isExternal: false, href: `/blog/${target}` };
}

/** Renders text containing **bold** spans and {{link:label|target}} tokens. */
export function renderTextWithLinks(text?: string) {
  if (!text) return null;

  const linkRegex = /\{\{link:([^|]+)\|([^}]+)\}\}/g;
  const parts = text.split(linkRegex);

  return parts.map((part, index) => {
    if (index % 3 === 0) {
      return part.split(/(\*\*.*?\*\*)/g).map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={`${index}-${i}`} className="font-semibold text-white">
              {p.replace(/\*\*/g, "")}
            </strong>
          );
        }
        return <span key={`${index}-${i}`}>{p}</span>;
      });
    }

    if (index % 3 === 1) return null;

    const label = parts[index - 1];
    const { isExternal, href } = resolveLinkTarget(part);

    if (isExternal) {
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
        >
          {label}
        </a>
      );
    }

    return (
      <Link
        key={index}
        to={href}
        className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
      >
        {label}
      </Link>
    );
  });
}
