import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { Reveal } from '../components/AbstractPageTransition';
import { ContactBanner } from '../components/ContactBanner';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Top Article Section: Back link -> Featured Image -> Topic -> Content */}
      <article className="mx-auto max-w-[1040px] px-6 pt-28 pb-20 md:px-12 lg:pt-32">
        <Reveal trigger="mount">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#34637D]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to blog</span>
          </Link>

          {/* Top Featured Image */}
          <div className="mt-6 overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-[#F4F7FA]">
            <img
              src={encodeURI(post.imageSrc)}
              alt={post.title}
              className="aspect-[16/9] max-h-[540px] w-full object-cover"
            />
          </div>

          {/* Topic / Title Below Image */}
          <div className="mt-10">
            <div className="bg-accent-gradient h-1 w-14" />

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#64748B]">
              <span className="font-semibold text-[#D78B51]">{post.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {post.author}
              </span>
            </div>

            <h1 className="mt-4 font-display font-semibold text-[#1D394B]">
              {post.title}
            </h1>

            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#475569]">
              {post.excerpt}
            </p>
          </div>
        </Reveal>

        {/* Article Body Content */}
        <Reveal delay={0.1} className="mt-10 border-t border-[#E2E8F0] pt-10">
          <div className="max-w-3xl space-y-6 text-base leading-[1.8] text-[#334155]">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-8">
            <a
              href={post.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#34637D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D394B]"
            >
              <span>Follow us on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#1D394B]/30 bg-white px-5 py-2.5 text-sm font-medium text-[#1D394B] transition-colors hover:border-[#1D394B] hover:bg-[#1D394B] hover:text-white"
            >
              <span>Browse all posts</span>
            </Link>
          </div>
        </Reveal>
      </article>

      {/* Related Articles */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <div className="bg-accent-gradient h-1 w-12" />
              <h2 className="mt-4 font-display font-semibold text-[#1D394B]">
                More from Tecnoglance.
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#34637D] transition-colors hover:text-[#D78B51]"
            >
              <span>View all</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <Link
                  to={`/blog/${item.slug}`}
                  className="card-tactile group flex h-full flex-col overflow-hidden"
                >
                  <div className="overflow-hidden border-b border-[#E2E8F0] bg-[#F4F7FA]">
                    <img
                      src={encodeURI(item.imageSrc)}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-semibold text-[#D78B51]">
                        {item.category} · {item.date}
                      </span>
                      <h3 className="mt-1.5 font-display font-semibold text-[#1D394B] group-hover:text-[#34637D]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#34637D] group-hover:text-[#D78B51]">
                      Read more <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
