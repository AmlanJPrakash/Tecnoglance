import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';

const TOTAL = BLOG_POSTS.length;
const CLONE_COUNT = 3;
const GAP_PX = 24;

export const BlogFocusCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [paused, setPaused] = useState(false);

  const trackPosts = [...BLOG_POSTS, ...BLOG_POSTS.slice(0, CLONE_COUNT)];

  useEffect(() => {
    if (paused || TOTAL <= CLONE_COUNT) return;
    const timer = window.setInterval(() => {
      setWithTransition(true);
      setIndex((prev) => prev + 1);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTransitionEnd = () => {
    if (index >= TOTAL) {
      setWithTransition(false);
      setIndex(0);
    }
  };

  useEffect(() => {
    if (!withTransition) {
      let innerFrame = 0;
      const outerFrame = window.requestAnimationFrame(() => {
        innerFrame = window.requestAnimationFrame(() => {
          setWithTransition(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(outerFrame);
        window.cancelAnimationFrame(innerFrame);
      };
    }
  }, [withTransition]);

  const goPrev = () => {
    setWithTransition(true);
    setIndex((prev) => (prev <= 0 ? TOTAL - 1 : prev - 1));
  };

  const goNext = () => {
    setWithTransition(true);
    setIndex((prev) => (prev >= TOTAL ? 1 : prev + 1));
  };

  const activeDot = index % TOTAL;

  return (
    <section
      id="insights"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-16 md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="bg-accent-gradient h-1 w-12" />
            <h2 className="mt-4 font-display font-semibold text-[#1D394B]">
              Latest from LinkedIn &amp; Blog.
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Field insights, LiDAR workflows, and engineering updates from our team.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous post"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-white text-[#1D394B] transition-colors hover:border-[#34637D] hover:text-[#34637D]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next post"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-white text-[#1D394B] transition-colors hover:border-[#34637D] hover:text-[#34637D]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              to="/blog"
              className="ml-1 inline-flex items-center gap-2 rounded-[4px] border border-[#1D394B]/30 bg-white px-5 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#1D394B] hover:bg-[#1D394B] hover:text-white"
            >
              <span>View all posts</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 3-At-A-Time Infinite Auto-Scrolling Carousel with Edge White Fade */}
        <div className="relative mt-10 overflow-hidden">
          <div
            aria-hidden="true"
            className="blog-dissolve-left pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 md:block lg:w-24"
          />
          <div
            aria-hidden="true"
            className="blog-dissolve-right pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 md:block lg:w-24"
          />
          <div
            onTransitionEnd={handleTransitionEnd}
            className="flex will-change-transform"
            style={{
              gap: `${GAP_PX}px`,
              transform: `translate3d(calc(-${index} * (var(--blog-card-w) + ${GAP_PX}px)), 0, 0)`,
              transition: withTransition ? 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
            }}
          >
            {trackPosts.map((post, idx) => (
              <Link
                key={`${post.id}-${idx}`}
                to={`/blog/${post.slug}`}
                aria-hidden={idx >= TOTAL}
                className="blog-3up-card card-tactile group flex shrink-0 flex-col overflow-hidden bg-white"
              >
                <div className="overflow-hidden border-b border-[#E2E8F0] bg-[#F4F7FA]">
                  <img
                    src={encodeURI(post.imageSrc)}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-semibold text-[#D78B51]">
                      {post.category} · {post.date}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 !text-[16px] font-semibold leading-snug text-[#1D394B] group-hover:text-[#34637D]">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#34637D] group-hover:text-[#D78B51]">
                    Read post <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Indicator Bars */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {BLOG_POSTS.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              aria-label={`Show post ${idx + 1}: ${post.title}`}
              onClick={() => {
                setWithTransition(true);
                setIndex(idx);
              }}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === activeDot ? 'bg-accent-gradient w-8' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
