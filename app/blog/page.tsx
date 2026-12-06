import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { fmtDate } from "@/components/seo/BlogArticle";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { getPosts } from "@/lib/blog";
import { COMPANY, OTHER_APPS } from "@/lib/content";
import { breadcrumbLd, graph, organizationLd, pageMetadata, websiteLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog: Google Play closed testing, testers and launching Android apps | Test4Test",
  description:
    "Honest comparisons, fixes for production access rejections and launch notes from Android developers getting through Google Play's 12-testers-for-14-days closed test.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getPosts();
  const ld = graph(
    organizationLd(),
    websiteLd(),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Nav home={false} />
      <main className="px-5 pb-10 pt-28 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-2">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-ink">Blog</span>
          </nav>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">The Test4Test blog</h1>
          <p className="mt-4 text-lg text-ink-2">
            Getting an Android app through Google Play&apos;s closed test: honest comparisons, fixes for rejections and what we learned
            launching our own apps.
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block rounded-3xl border border-line bg-card p-6 transition-colors hover:border-primary/40">
                  <span className="mono-label text-[10px] text-primary">{p.eyebrow}</span>
                  <h2 className="mt-2 text-xl font-bold tracking-tight group-hover:text-primary">{p.title}</h2>
                  <p className="mt-2 text-ink-2">{p.description}</p>
                  <p className="mt-4 flex items-center gap-1 text-sm text-ink-2">
                    <time dateTime={p.dateModified}>{fmtDate(p.dateModified)}</time> · {p.readingMinutes} min read
                    <ArrowRight className="ml-auto size-4" />
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <section className="mt-16 rounded-3xl border border-line bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Built by {COMPANY}</h2>
            <p className="mt-2 text-ink-2">Test4Test is made by a small studio. Our Android apps went through the same closed test you&apos;re facing.</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {OTHER_APPS.map((a) => (
                <li key={a.name}>
                  <a href={a.href} target="_blank" rel="noopener" className="flex h-full items-start gap-2 rounded-2xl border border-line p-4 hover:border-primary/40">
                    <span>
                      <span className="font-semibold">{a.name}</span>
                      <span className="mt-1 block text-sm text-ink-2">{a.text}</span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-ink-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
