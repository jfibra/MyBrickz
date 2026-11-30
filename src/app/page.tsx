import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Calendar, User } from "lucide-react";
import {
  SERVICES,
  WORK_PROCESS,
  STATS,
  PROJECTS,
  PARTNER_LOGOS,
  BLOG_POSTS,
} from "@/data/brickz";
import { HeroSlider } from "@/components/home/HeroSlider";
import { AboutSection } from "@/components/home/AboutSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";

export default function HomePage() {
  return (
    <>
      {/* 1 & 2. Hero Slider + 3-Column Feature Highlights */}
      <HeroSlider />

      {/* 3. About Brickz Construction */}
      <AboutSection />

      {/* 4. Our Providing Services */}
      <section className="relative overflow-hidden bg-[#1C1C1D] py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: "url('/images/brickz/service-item-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Our Providing Services
              </span>
              <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-[44px]">
                Innovative Design &amp; Reliable Construction Services
              </h2>
            </div>
            <Link href="/services" className="btn-brickz w-fit">
              View All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.slice(0, 4).map((service) => (
              <div
                key={service.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#252527] transition hover:-translate-y-1 hover:border-[#FED403]/60"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-md bg-[#FED403] px-2.5 py-1 font-display text-xs font-bold text-[#1C1C1D]">
                      {service.number}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-white transition group-hover:text-[#FED403]">
                      <Link href={`/services/${service.slug}`}>
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                      {service.shortDesc}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {service.bullets.slice(0, 2).map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-2 text-xs font-medium text-neutral-300"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FED403]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FED403] transition hover:gap-2.5"
                  >
                    Explore More
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-center text-sm text-neutral-300">
            <span>Facing obstacles in your upcoming construction build?</span>
            <Link
              href="/services"
              className="font-semibold text-[#FED403] underline underline-offset-4 hover:text-white"
            >
              View All 6 Services →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CTA Banner ("Have a Project in Mind? Let's Talk") */}
      <section className="bg-[#FED403] py-12 text-[#1C1C1D]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#1C1C1D] p-3">
              <img
                src="/images/brickz/envlope.svg"
                alt="Contact"
                className="h-7 w-7 object-contain"
              />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Ready to Build?
              </span>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Have a Project in Mind? Let&apos;s Talk
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <img
              src="/images/brickz/cta-author.png"
              alt="Brickz Lead Consultant"
              className="hidden h-14 w-auto object-contain sm:block"
            />
            <Link href="/contact-us" className="btn-brickz-dark">
              Contact Our Experts
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Our Work Process */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Work Process
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl lg:text-[44px]">
                Our Work Process
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#59585D]">
                We support developers and enterprises across commercial,
                residential, industrial, and civil sectors with a disciplined
                four-stage delivery blueprint.
              </p>
              <div className="mt-7 overflow-hidden rounded-2xl">
                <img
                  src="/images/brickz/process.jpg"
                  alt="Brickz Construction Process"
                  className="h-72 w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {WORK_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="group rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-7 transition hover:border-[#1C1C1D] hover:bg-white hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-[#1C1C1D]/20 transition group-hover:text-[#FED403]">
                      {item.step}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1C1D] text-white transition group-hover:bg-[#FED403] group-hover:text-[#1C1C1D]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#1C1C1D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#59585D]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Kinetic Marquee Band */}
      <section className="overflow-hidden border-y border-[#E5E5E7] bg-[#F6F6F6] py-7">
        <div className="animate-brickz-marquee items-center gap-12">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-12 pr-12">
              {["Construction", "Building", "Renovation", "Civil Works", "Architecture"].map(
                (word, idx) => (
                  <div key={word + loopIdx} className="flex items-center gap-12">
                    <span
                      className={`font-display text-4xl font-bold uppercase sm:text-6xl ${
                        idx % 2 === 0 ? "text-[#1C1C1D]" : "text-stroke-dark"
                      }`}
                    >
                      {word}
                    </span>
                    <img
                      src="/images/brickz/admin-0ajax.png"
                      alt=""
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-[#FED403]"
                    />
                  </div>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 8. Why Choose Us */}
      <WhyChooseUsSection />

      {/* 9. Counter Stats Strip */}
      <section className="bg-[#FED403] py-14 text-[#1C1C1D]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div
              key={stat.index}
              className="flex items-center justify-between border-b border-[#1C1C1D]/15 pb-5 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0 lg:last:border-r-0"
            >
              <div>
                <div className="font-display text-4xl font-bold sm:text-5xl">
                  {stat.number}
                  <span>{stat.suffix}</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-[#1C1C1D]/80">
                  {stat.label}
                </div>
              </div>
              <span className="font-display text-xl font-bold text-[#1C1C1D]/30">
                {stat.index}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Our Featured Projects */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Our Featured Projects
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl lg:text-[44px]">
                Our Project Excellence
              </h2>
            </div>
            <Link href="/projects" className="btn-brickz w-fit">
              View All Projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 6).map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-[#1C1C1D]"
              >
                <div className="h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D]/92 via-[#1C1C1D]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <span className="inline-block rounded bg-[#FED403] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1C1C1D]">
                      {project.category}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white transition group-hover:text-[#FED403]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-300">
                      {project.location} • {project.year}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition group-hover:bg-[#FED403] group-hover:text-[#1C1C1D]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Flexible Pricing Plan */}
      <PricingSection />

      {/* 12. Testimonials */}
      <TestimonialsSection />

      {/* 13. Partner Logos Marquee */}
      <section className="overflow-hidden border-y border-[#E5E5E7] bg-[#F6F6F6] py-10">
        <div className="animate-brickz-marquee items-center gap-16">
          {[...PARTNER_LOGOS.slice(0, 8), ...PARTNER_LOGOS.slice(0, 8)].map(
            (logo, idx) => (
              <div
                key={logo + idx}
                className="flex h-14 w-36 shrink-0 items-center justify-center opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              >
                <img
                  src={logo}
                  alt="Partner Brand"
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            )
          )}
        </div>
      </section>

      {/* 14. Featured News & Insights */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Read Our Blog &amp; News
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl lg:text-[44px]">
                Featured News &amp; Insights
              </h2>
            </div>
            <Link href="/blog" className="btn-brickz w-fit">
              View All Articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative h-56 overflow-hidden"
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
                    <div className="flex items-center gap-4 text-xs text-[#59585D]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#1C1C1D]" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-[#1C1C1D]" />
                        {post.author}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#1C1C1D] transition group-hover:text-[#59585D]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#59585D]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#E5E5E7] pt-4">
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

      {/* 15. Contact & Estimate Strip */}
      <HomeContactSection />
    </>
  );
}
