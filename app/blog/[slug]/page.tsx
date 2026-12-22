import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { fetchBlogBySlug } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) notFound();

  return (
    <PublicShell>
      <article className="py-12 sm:py-16">
        <div className="container-luxury max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/70 transition hover:text-amberx-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to blog
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-amberx-dark">
            {post.category} · {post.readTime}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-charcoal/60">
            By {post.author} · Published {post.publishedAt}
          </p>

          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl bg-sand-100 shadow-card">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/80">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-sand-200 bg-white p-7 shadow-card">
            <h2 className="font-display text-xl font-bold text-charcoal">
              Ready to book your Dubai desert experience?
            </h2>
            <p className="mt-1.5 text-sm text-charcoal/70">
              Browse Morning, Evening, Overnight, Private VIP safaris, and open-dune
              buggy rides with free Dubai hotel pickup.
            </p>
            <Link href="/tours" className="btn-primary mt-5">
              View Safari Packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </PublicShell>
  );
}
