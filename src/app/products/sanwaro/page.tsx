import React from 'react';
import type { Metadata } from 'next';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Icon from '@/components/ui/AppIcon';
import SanwaroPlans from '@/app/components/SanwaroPlans';
import { sanwaroPlans } from '@/app/products/products';
import { siteConfig, siteUrl } from '@/app/seo';

const title = 'Sanwaro: salon management software';
const description =
  'Sanwaro is salon management software for online bookings, walk-in queue, calendar, billing, staff, client records and reports. Basic ₹100/month, Pro ₹200/month, with a 30-day free trial. By RNP Tech Solutions, Baleswar, Odisha.';
const pageUrl = `${siteUrl}/products/sanwaro`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/products/sanwaro',
  },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: siteConfig.legalName,
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [siteConfig.ogImage],
  },
};

const coreFeatures = [
  { icon: 'GlobeAltIcon', label: 'Online bookings' },
  { icon: 'QueueListIcon', label: 'Walk-in queue' },
  { icon: 'CalendarDaysIcon', label: 'Calendar' },
  { icon: 'ReceiptPercentIcon', label: 'Billing (POS)' },
  { icon: 'UserGroupIcon', label: 'Staff management' },
  { icon: 'IdentificationIcon', label: 'Client records' },
  { icon: 'ChartBarIcon', label: 'Reports' },
];

const proFeatures = ['Packages', 'Memberships', 'Offers', 'Loyalty', 'WhatsApp marketing'];

export default function SanwaroPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Sanwaro',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description,
        url: pageUrl,
        publisher: { '@id': `${siteUrl}/#organization` },
        offers: sanwaroPlans.flatMap((plan) => [
          {
            '@type': 'Offer',
            name: `Sanwaro ${plan.name} (monthly)`,
            price: String(plan.monthly),
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: `Sanwaro ${plan.name} (yearly)`,
            price: String(plan.yearly),
            priceCurrency: 'INR',
            url: pageUrl,
          },
        ]),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products` },
          { '@type': 'ListItem', position: 3, name: 'Sanwaro', item: pageUrl },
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
        <div
          className="absolute top-24 right-12 w-[320px] h-[320px] opacity-20 animate-blob"
          style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 65%)', filter: 'blur(70px)' }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent text-xs font-700 uppercase tracking-widest">Products</span>
            </div>
            <h1 className="text-[clamp(2.5rem,6vw,4.8rem)] font-800 leading-[1.05] tracking-tight text-white mb-6">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-3xl mb-10">
              Online bookings, walk-in queue, calendar, billing (POS), staff management, client records and reports. Pro adds packages, memberships, offers, loyalty and WhatsApp marketing.
            </p>
            <a
              href={siteConfig.sanwaroLive ? siteConfig.sanwaroUrl : '/contact'}
              className="btn-primary px-8 py-4 rounded-full text-base font-600 inline-flex items-center justify-center gap-2"
            >
              <span>{siteConfig.sanwaroLive ? 'Open Sanwaro' : 'Request access'}</span>
              <Icon name="ArrowUpRightIcon" size={18} className="text-white" />
            </a>
            <p className="text-white/65 text-sm mt-6">Sanwaro is a product of RNP Tech Solutions.</p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-24 md:py-28 bg-background">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-800 tracking-tight leading-tight text-foreground mb-10">What Sanwaro does</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {coreFeatures.map((feature) => (
              <div key={feature.label} className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                <Icon name={feature.icon as Parameters<typeof Icon>[0]['name']} size={24} className="text-primary mb-4" />
                <p className="text-foreground text-base font-700">{feature.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-[28px] p-6 md:p-8 shadow-sm mt-8">
            <h3 className="text-xl font-800 text-foreground mb-5">Pro adds</h3>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {proFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-primary shrink-0" />
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="px-6 md:px-12 py-24 md:py-28 bg-[#F0F2FF]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-800 tracking-tight leading-tight text-foreground mb-10">Sanwaro pricing</h2>
          <SanwaroPlans />
        </div>
      </section>

      <Footer />
    </main>
  );
}
