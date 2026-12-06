import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { PlayBadge } from "@/components/ui/PlayBadge";
import { type BlogPost, getPosts } from "@/lib/blog";
import { AUTHOR } from "@/lib/content";
import { GUIDES } from "@/lib/guides";
import { articleLd, breadcrumbLd, faqLd, graph, organizationLd, websiteLd } from "@/lib/seo";

export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

type RelatedLink = { href: string; label: string; title: string };

/** Related slugs can point at a guide (/slug) or another post (/blog/slug). */
function resolveRelated(slugs: string[]): RelatedLink[] {
  return slugs
    .map((s) => {
      const g = GUIDES.find((x) => x.slug === s);
      if (g) return { href: `/${g.slug}`, label: "Guide", title: g.h1 };
      const p = getPosts().find((x) => x.slug === s);
      if (p) return { href: `/blog/${p.slug}`, label: p.eyebrow, title: p.title };
      return null;
    })
    .filter((x): x is RelatedLink => x !== null);
}

export function BlogArticle({ post }: { post: BlogPost }) {
  const path = `/blog/${post.slug}`;
  const related = resolveRelated(post.related);
  const ld = graph(
    organizationLd(),
    websiteLd(),
    articleLd({
      title: post.title,
      description: post.description,
      path,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      author: AUTHOR,
      type: "BlogPosting",
    }),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ]),
    ...(post.faq.length ? [faqLd(post.faq)] : []),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Nav home={false} />
      <main className="px-5 pb-10 pt-28 sm:pt-32">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-2">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href="/blog" className="hover:text-ink">
              Blog
            </Link>
          </nav>

          <header className="mt-6">
            <span className="mono-label rounded-full border border-line bg-card px-3 py-1.5 text-[11px] text-primary">[ {post.eyebrow} ]</span>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-ink-2">
              By {AUTHOR.name}, {AUTHOR.role} · Updated <time dateTime={post.dateModified}>{fmtDate(post.dateModified)}</time> ·{" "}
              {post.readingMinutes} min read
            </p>
          </header>

          {post.answer && (
            <section aria-label="Quick answer" className="mt-8 rounded-3xl border border-primary/30 bg-card p-6 sm:p-7">
              <p className="mono-label text-[11px] text-primary">Quick answer</p>
              <p className="mt-3 text-lg leading-relaxed">{post.answer}</p>
            </section>
          )}

          {post.headings.length > 2 && (
            <nav aria-label="On this page" className="mt-8 rounded-3xl border border-line bg-card p-6">
              <p className="mono-label text-[11px] text-ink-2">On this page</p>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {post.headings.map((h, i) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="flex gap-2 text-ink-2 hover:text-primary">
                      <span className="font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="prose-blog mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faq.length > 0 && (
            <section className="mt-14">
              <h2 id="faq" className="scroll-mt-28 text-2xl font-bold tracking-tight sm:text-3xl">
                Frequently asked questions
              </h2>
              <div className="mt-6 flex flex-col gap-3">
                {post.faq.map((f) => (
                  <details key={f.q} className="group rounded-3xl border border-line bg-card px-6 py-5 open:border-primary/40">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                      <h3>{f.q}</h3>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tag text-xl leading-none transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-ink-2">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <aside className="mt-14 flex gap-4 rounded-3xl border border-line bg-card p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-lg font-bold text-white">
              {AUTHOR.name[0]}
            </span>
            <div>
              <p className="font-semibold">
                {AUTHOR.name} <span className="font-normal text-ink-2">· {AUTHOR.role}</span>
              </p>
              <p className="mt-1 text-ink-2">{AUTHOR.bio}</p>
            </div>
          </aside>

          <section className="mt-8 rounded-[32px] border border-line bg-card p-8 text-center">
            <h2 className="text-balance text-2xl font-bold tracking-tight">Need testers for your closed test?</h2>
            <p className="mx-auto mt-3 max-w-lg text-ink-2">
              Test4Test is free with tokens you earn by testing other developers&apos; apps. Every tester uploads dated proof daily for 14 days.
            </p>
            <div className="mt-6 flex justify-center">
              <PlayBadge placement={`blog-${post.slug}`} size="lg" />
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-bold">Keep reading</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-primary/40">
                      <span className="mono-label text-[10px] text-primary">{r.label}</span>
                      <span className="mt-2 font-semibold">{r.title}</span>
                      <span className="mt-auto flex items-center gap-1 pt-3 text-sm text-ink-2">
                        Read <ArrowRight className="size-3.5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
