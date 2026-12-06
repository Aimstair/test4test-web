// Blog posts are Markdown files in content/blog/<slug>.md with YAML frontmatter.
// Read at build time only (static export), so fs is safe here.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

export type BlogFaq = { q: string; a: string };
export type BlogHeading = { id: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** <title> tag; defaults to title. */
  metaTitle: string;
  description: string;
  eyebrow: string;
  /** Answer-first summary shown above the article (featured snippets, AI answers). */
  answer?: string;
  keywords: string[];
  datePublished: string;
  dateModified: string;
  faq: BlogFaq[];
  /** Slugs of related guides (lib/guides.ts) or other posts. */
  related: string[];
  draft: boolean;
  html: string;
  headings: BlogHeading[];
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function render(markdown: string) {
  const headings: BlogHeading[] = [];
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) headings.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.startsWith("https://test4test.live");
        const t = title ? ` title="${title}"` : "";
        return external ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>` : `<a href="${href}"${t}>${text}</a>`;
      },
      // Wide comparison tables scroll sideways on phones instead of breaking the layout.
      table(token) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const body = token.rows
          .map((row) => `<tr>${row.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
    },
  });
  const html = md.parse(markdown, { async: false }) as string;
  return { html, headings };
}

const toDate = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v));

function load(file: string): BlogPost {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const { html, headings } = render(content);
  const words = content.split(/\s+/).filter(Boolean).length;
  const datePublished = toDate(data.date);
  return {
    slug,
    title: data.title,
    metaTitle: data.metaTitle ?? data.title,
    description: data.description,
    eyebrow: data.eyebrow ?? "Blog",
    answer: data.answer,
    keywords: data.keywords ?? [],
    datePublished,
    dateModified: data.updated ? toDate(data.updated) : datePublished,
    faq: data.faq ?? [],
    related: data.related ?? [],
    draft: Boolean(data.draft),
    html,
    headings,
    readingMinutes: Math.max(1, Math.round(words / 230)),
  };
}

let cache: BlogPost[] | null = null;

/**
 * Published posts, newest first. Posts with `draft: true` are never built, and
 * posts dated in the future stay hidden until a build runs on or after that date.
 */
export function getPosts(): BlogPost[] {
  if (!cache) {
    const today = new Date().toISOString().slice(0, 10);
    const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".md")) : [];
    cache = files
      .map(load)
      .filter((p) => !p.draft && p.datePublished <= today)
      .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  }
  return cache;
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
