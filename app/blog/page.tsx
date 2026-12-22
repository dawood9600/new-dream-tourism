import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { fetchBlogs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Desert Safari Blog & Guides",
  description:
    "Practical planning advice from our Dubai desert marshals—best seasons, packing checklists, dune buggy vs quad bike comparisons, and camp tips.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await fetchBlogs();

  return (
    <PublicShell>
      <section className="border-b border-sand-200 bg-white py-14 sm:py-16">
        <div className="container-luxury">
          <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
            Desert Dispatch
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Safari Planning Guides & Tips
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charcoal/70">
            Honest advice to help you pick the right season, attire, and adventure
            pace before heading out into the Lahbab red dunes.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-luxury">
          <div className="grid gap-8 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-amberx-dark">
                    {post.category} · {post.readTime}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold leading-snug text-charcoal transition group-hover:text-amberx-dark">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 text-xs font-medium text-charcoal/50">
                    {post.author} · {post.publishedAt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
