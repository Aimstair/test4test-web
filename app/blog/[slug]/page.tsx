import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/seo/BlogArticle";
import { getPost, getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

// Only published Markdown files in content/blog exist; everything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}
