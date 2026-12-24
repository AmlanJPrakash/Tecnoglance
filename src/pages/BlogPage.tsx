import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { Reveal } from '../components/AbstractPageTransition';
import { InnerPageHero } from '../components/InnerPageHero';
import { ContactBanner } from '../components/ContactBanner';
import { HatchBand } from '../components/HatchBand';
import { BLOG_POSTS, type BlogCategory, type BlogPost } from '../data/blogData';

const CATEGORIES: BlogCategory[] = [
  'All',
  'Geospatial & LiDAR',
  'Drone & Survey',
  'LinkedIn Updates',
];

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS.filter((p) => p.id !== featuredPost.id)
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#F8FAFC]">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="hover:text-[#DB8D53]">
              HOME
            </Link>
            <span>/</span>
            <span>BLOG</span>
          </>
        }
        title="Insights, field notes & LinkedIn updates."
        subtitle="Articles, project learnings, and LinkedIn highlights from Tecnoglance’s geospatial, AI, and software engineering teams."
        primaryCta={{ label: 'Explore articles', scrollTo: 'blog-feed' }}
        secondaryCta={{ label: 'Connect on LinkedIn', to: '/contact' }}
        imageSrc="/assets/generated/home-about.jpg"
        imageAlt="Tecnoglance Blog and Insights"
        imageLabel="BLOG / LINKEDIN HIGHLIGHTS"
      />

      {/* Category Filter & LinkedIn Banner Bar */}
      <section className="border-b border-[#E2E8F0] bg-white py-6">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 lg:flex-row lg:items-center md:px-12 lg:px-24">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-[4px] border px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#34637D] bg-[#34637D] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#366684] hover:text-[#1D394B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <a
            href="https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-[4px] border border-[#366684] bg-[#F2F6F9] px-4 py-2 text-xs font-semibold text-[#366684] transition-colors hover:bg-[#366684] hover:text-white lg:self-auto"
          >
            <span>Follow Tecnoglance on LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Featured Story — Asymmetric Overlapping Layout */}
      {selectedCategory === 'All' && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <Reveal className="relative lg:col-span-6">
                <div className="overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA] shadow-lg">
                  <img
                    src={encodeURI(featuredPost.imageSrc)}
                    alt={featuredPost.title}
                    className="aspect-square w-full object-contain"
                  />
                </div>
              </Reveal>

              <Reveal
                delay={0.08}
                className="card-tactile relative z-10 p-8 shadow-[0_20px_48px_-14px_rgba(29,57,75,0.16)] md:p-10 lg:col-span-6 lg:-ml-12"
              >
                <div className="h-1 w-14 bg-accent-gradient" />
                <div className="mt-5 flex items-center gap-3 font-mono text-xs text-[#64748B]">
                  <span className="text-[#DB8D53]">{featuredPost.category}</span>
                  <span>·</span>
                  <span>{featuredPost.date}</span>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[#1D394B] md:text-4xl">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#475569] md:text-base">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActivePost(featuredPost)}
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
                  >
                    <span>Read article</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={featuredPost.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#366684] hover:text-[#DB8D53]"
                  >
                    <span>View on LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* Blog & LinkedIn Posts Grid — 3 to 4 columns side by side */}
      <section id="blog-feed" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPosts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.05}>
                <article className="card-tactile group flex h-full flex-col overflow-hidden">
                  <div className="overflow-hidden border-b border-[#E2E8F0] bg-[#F4F7FA]">
                    <img
                      src={encodeURI(post.imageSrc)}
                      alt={post.title}
                      loading="lazy"
                      className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#64748B]">
                        <span className="truncate text-[#DB8D53]">{post.category}</span>
                        <span className="shrink-0">{post.date}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#1D394B] transition-colors group-hover:text-[#366684]">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5">
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#366684] hover:text-[#DB8D53]"
                      >
                        <span>Read post</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={post.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B] hover:text-[#366684]"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner
        heading="Want to collaborate or feature a project?"
        subheading="Connect with our team in Bhubaneswar or follow our ongoing updates on LinkedIn."
      />

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1D394B]/60 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#E2E8F0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-white/90 text-[#1D394B] shadow hover:bg-[#DB8D53] hover:text-white"
              aria-label="Close article"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={encodeURI(activePost.imageSrc)}
              alt={activePost.title}
              className="max-h-[420px] w-full border-b border-[#E2E8F0] bg-[#F4F7FA] object-contain"
            />
            <div className="p-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#64748B]">
                <span className="text-[#DB8D53]">{activePost.category}</span>
                <span>·</span>
                <span>{activePost.date}</span>
                <span>·</span>
                <span>{activePost.author}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#1D394B] md:text-3xl">
                {activePost.title}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-5">
                <a
                  href={activePost.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
                >
                  <span>Open on LinkedIn</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="text-sm font-medium text-[#64748B] hover:text-[#1D394B]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
