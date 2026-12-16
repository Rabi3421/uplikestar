export const sanwaroPlans = [
  {
    name: 'Basic',
    monthly: 100,
    yearly: 1000,
    features: [
      'Online bookings, walk-in queue and calendar',
      'Billing (POS)',
      'Staff management and client records',
      'Up to 5 service staff',
      'Reports for the last 7 days',
    ],
  },
  {
    name: 'Pro',
    monthly: 200,
    yearly: 2000,
    features: [
      'Everything in Basic',
      'Up to 20 staff, including front desk',
      'Reports with full history',
      'Packages, memberships and offers',
      'Loyalty and WhatsApp marketing',
    ],
  },
];

export const formatRupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

// To add a product, add one entry here and create its page at src/app/products/<slug>/page.tsx.
// The products page, sitemap and structured data all read this list.
export const products = [
  {
    slug: 'sanwaro',
    name: 'Sanwaro',
    description: 'Salon management software for online bookings, billing, staff and client records.',
    fromPrice: 100, // Lowest monthly price in rupees
  },
];

export const productPath = (slug: string) => `/products/${slug}`;
