"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { blogPosts } from "@/data/blog";
import { getBlogImage } from "@/data/images";

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Blog"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <section className="py-16">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

function BlogCard({
  post,
  index,
}: {
  post: (typeof blogPosts)[0];
  index: number;
}) {
  const [imgSrc, setImgSrc] = useState(post.image);

  return (
    <AnimateIn animation="fadeInUp" delay={index * 0.1}>
      <article className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-medik">
        <div className="relative aspect-[16/10] bg-surface">
          <Image
            src={imgSrc}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImgSrc(getBlogImage(post.slug))}
          />
        </div>
        <div className="p-6">
          <span className="text-xs font-semibold uppercase text-primary">
            {post.category}
          </span>
          <h2 className="mt-2 font-heading text-xl font-bold hover:text-primary">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
          <p className="mt-4 text-xs text-muted">
            {post.date} · {post.author}
          </p>
        </div>
      </article>
    </AnimateIn>
  );
}
