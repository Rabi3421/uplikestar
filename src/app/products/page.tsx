import React from 'react';
import type { Metadata } from 'next';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Icon from '@/components/ui/AppIcon';
import { formatRupees, sanwaroPlans } from '@/app/components/SanwaroPlans';
import { siteConfig, siteUrl } from '@/app/seo';

const title = 'Products';
const description = 'Software products from RNP Tech Solutions, including Sanwaro, salon management software.';
const pageUrl = `${siteUrl}/products`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Products | RNP Tech Solutions',
    description,
    url: pageUrl,
    siteName: siteConfig.legalName,
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Products | RNP Tech Solutions',
    description,
    images: [siteConfig.ogImage],
  },
};

const products = [
  {
    name: 'Sanwaro',
    description: 'Salon management software for online bookings, billing, staff and client records.',
    price: `From ${formatRupees(Math.min(...sanwaroPlans.map((plan) => plan.monthly)))}/month`,
    href: '/products/sanwaro',
  },
];

export default function ProductsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Products | RNP Tech Solutions',
        url: pageUrl,
        description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Products', item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="relative overflow-x-hidden bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />

      <section className="relative overflow-hidden bg-gradient-hero px-6 md:px-12 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A2E]/95 via-[#1B1464]/80 to-[#0D0D1A]/90" />
        <div className="absolute inset-0 grid-bg opacity-25" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <h1 className="text-[clamp(2.5rem,6vw,4.8rem)] font-800 leading-[1.05] tracking-tight text-white mb-6">
            Our Products
          </h1>
          <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-3xl">
            Software made by RNP Tech Solutions.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <a
              key={product.name}
              href={product.href}
              className="bg-card border border-border rounded-[32px] p-8 md:p-10 shadow-sm hover:shadow-card-hover transition-all"
            >
              <h2 className="text-3xl font-800 text-foreground mb-3">{product.name}</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">{product.description}</p>
              <p className="text-xl font-700 text-foreground mb-6">{product.price}</p>
              <span className="inline-flex items-center gap-2 text-primary text-sm font-600">
                View {product.name}
                <Icon name="ArrowRightIcon" size={16} className="text-primary" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
