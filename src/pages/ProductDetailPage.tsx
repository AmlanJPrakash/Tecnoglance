import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SHOWCASE_PRODUCTS } from '../data/productsData';
import { Reveal } from '../components/AbstractPageTransition';
import { ContactBanner } from '../components/ContactBanner';
import { InnerPageHero } from '../components/InnerPageHero';
import { HatchBand } from '../components/HatchBand';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = SHOWCASE_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return <Navigate to="/#products" replace />;
  }

  const otherProducts = SHOWCASE_PRODUCTS.filter((item) => item.slug !== product.slug);

  return (
    <div className="bg-white">
      <InnerPageHero
        breadcrumb={
          <>
            <Link to="/" className="transition-colors hover:text-[#34637D]">
              Home
            </Link>
            <span>/</span>
            <Link to="/#products" className="transition-colors hover:text-[#34637D]">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#1D394B]">{product.category}</span>
          </>
        }
        title={product.name}
        subtitle={product.summary}
        primaryCta={{ label: 'Request a demo', to: '/contact' }}
        secondaryCta={{ label: 'Explore features', scrollTo: 'product-overview' }}
        imageSrc={product.imageSrc}
        imageAlt={product.name}
        imageLabel={`${product.brand} / ${product.category}`}
      />

      {/* Metrics Strip with Architectural Hairline Grid */}
      <section id="product-overview" className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {product.stats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.06}
                className="border-b border-[#E2E8F0] px-8 py-10 md:border-b-0 md:border-r md:last:border-r-0 lg:px-12"
              >
                <div
                  style={{ color: product.panelBg }}
                  className="font-display text-4xl font-semibold tracking-tight lg:text-5xl"
                >
                  {stat.value}
                </div>
                <p className="mt-2 text-sm text-[#475569]">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Overview & Key Highlights */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12 lg:px-24">
          <Reveal className="lg:col-span-7">
            <div className="bg-accent-gradient h-1 w-12" />
            <h2 className="mt-5 font-display font-semibold text-[#1D394B]">
              {product.headline}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#475569]">
              {product.overview.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border border-[#E2E8F0] p-7 md:p-8">
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: product.panelBg }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <h3 className="!text-base font-semibold text-[#1D394B]">
                  Platform highlights
                </h3>
              </div>
              <ul className="mt-6 divide-y divide-[#E2E8F0]">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-sm text-[#475569]">
                    <Check
                      style={{ color: product.panelBg }}
                      className="mt-0.5 h-4 w-4 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <HatchBand variant="light" heightClassName="h-9 md:h-11" />

      {/* Capabilities Grid */}
      <section className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 lg:px-24">
          <Reveal>
            <h2 className="font-display font-semibold text-[#1D394B]">Core capabilities.</h2>
            <p className="mt-2 text-base text-[#475569]">
              Placeholder feature modules — ready to customize with your final documentation.
            </p>
          </Reveal>
        </div>
        <div className="border-t border-[#E2E8F0]" />
        <div className="mx-auto max-w-[1440px] border-x border-[#E2E8F0]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {product.features.map((feat, idx) => (
              <Reveal
                key={feat.title}
                delay={idx * 0.05}
                className="border-b border-[#E2E8F0] px-7 py-9 md:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <span
                  style={{ color: product.panelBg }}
                  className="font-mono text-xs font-semibold"
                >
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-display !text-lg font-semibold text-[#1D394B]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {feat.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other Products */}
      <section className="border-t border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
          <h2 className="!text-2xl font-semibold text-[#1D394B]">Explore more platforms.</h2>
          <div className="mt-8 grid grid-cols-1 gap-0 border border-[#E2E8F0] md:grid-cols-3">
            {otherProducts.map((other) => (
              <Link
                key={other.slug}
                to={`/products/${other.slug}`}
                className="group flex flex-col justify-between border-b border-[#E2E8F0] p-7 transition-colors hover:bg-[#F8FAFC] md:border-b-0 md:border-r md:last:border-r-0"
              >
                <div>
                  <span
                    style={{ backgroundColor: other.panelBg }}
                    className="inline-block h-1.5 w-8 rounded-full"
                  />
                  <h3 className="mt-4 font-display font-semibold text-[#1D394B] group-hover:text-[#34637D]">
                    {other.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569]">{other.tagline}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#34637D] group-hover:text-[#D78B51]">
                  View platform <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner />
    </div>
  );
};
