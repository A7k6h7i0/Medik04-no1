"use client";

import Image from "next/image";
import { useState } from "react";
import type { BlogPost } from "@/data/blog";
import { getBlogImage } from "@/data/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { AnimateIn } from "@/components/ui/AnimateIn";

export function BlogPostContent({ post }: { post: BlogPost }) {
  const [imgSrc, setImgSrc] = useState(post.image);

  return (
    <>
      <PageHeader
        title={post.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <article className="py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <AnimateIn animation="fadeInDown">
            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl bg-surface">
              <Image
                src={imgSrc}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                onError={() => setImgSrc(getBlogImage(post.slug))}
              />
            </div>
            <p className="text-sm text-primary">
              {post.category} · {post.date} · {post.author}
            </p>
            {post.content.map((para) => (
              <p key={para.slice(0, 24)} className="mt-6 leading-relaxed text-muted">
                {para}
              </p>
            ))}
          </AnimateIn>
        </div>
      </article>
    </>
  );
}
