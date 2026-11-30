import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User, Clock, Quote, ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { BLOG_POSTS } from "@/data/brickz";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return { title: post ? post.title : "Article" };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const recent = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <>
      <PageBanner
        title={post.title}
        breadcrumb={post.category}
        parentLabel="Blog"
        parentHref="/blog"
        background="/images/brickz/inner_banner_08.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Article */}
            <article className="lg:col-span-8">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 border-b border-[#E5E5E7] pb-5 text-sm text-[#59585D]">
                <span className="rounded bg-[#FED403] px-3 py-1 text-xs font-bold text-[#1C1C1D]">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#1C1C1D]" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#1C1C1D]" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#1C1C1D]" />
                  {post.readTime}
                </span>
              </div>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#59585D]">
                <p className="text-lg font-medium text-[#1C1C1D]">
                  {post.excerpt}
                </p>
                {post.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <blockquote className="my-8 rounded-2xl border-l-4 border-[#FED403] bg-[#F6F6F6] p-7">
                <Quote className="h-7 w-7 text-[#FED403]" />
                <p className="mt-3 font-display text-xl font-bold text-[#1C1C1D]">
                  &ldquo;{post.quote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#59585D]">
                  — {post.author}, Brickz Construction
                </footer>
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E7] pt-6">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F6F6F6] px-3 py-1.5 text-xs font-semibold text-[#1C1C1D]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1D] hover:text-[#59585D]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to All Articles
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-7 lg:col-span-4">
              <div className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-6">
                <h3 className="font-display text-xl font-bold text-[#1C1C1D]">
                  Recent Articles
                </h3>
                <div className="mt-5 space-y-4">
                  {recent.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group flex items-center gap-4"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-16 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div>
                        <div className="text-xs text-[#59585D]">{item.date}</div>
                        <div className="mt-0.5 line-clamp-2 font-display text-sm font-bold text-[#1C1C1D] group-hover:text-[#59585D]">
                          {item.title}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#1C1C1D] p-7 text-white">
                <h3 className="font-display text-2xl font-bold">
                  Planning a Construction Project?
                </h3>
                <p className="mt-2.5 text-sm text-neutral-300">
                  Connect with our engineers for feasibility studies, cost
                  estimates, and turnkey delivery.
                </p>
                <Link href="/appointment" className="btn-brickz mt-6 w-full">
                  Get Free Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
