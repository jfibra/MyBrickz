import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, User, Clock, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { BLOG_POSTS } from "@/data/brickz";

export const metadata: Metadata = {
  title: "Blog & News",
};

export default function BlogPage() {
  return (
    <>
      <PageBanner
        title="Blog & Construction Insights"
        breadcrumb="Blog"
        background="/images/brickz/inner_banner_07.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative h-60 overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded bg-[#FED403] px-3 py-1 text-xs font-bold text-[#1C1C1D]">
                    {post.category}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#59585D]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#1C1C1D]" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-[#1C1C1D]" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#1C1C1D]" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold text-[#1C1C1D] transition group-hover:text-[#59585D]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#59585D]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E5E5E7] pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1C1D] transition hover:text-[#59585D]"
                    >
                      Read Full Article
                      <ArrowUpRight className="h-4 w-4 text-[#FED403]" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
