import React from 'react';

import Icon from '@/components/ui/AppIcon';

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
      'Reports with 7 days of history',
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

export default function SanwaroPlans() {
  return (
    <>
      <div className="bg-card border border-border rounded-[28px] p-6 md:p-8 shadow-sm mb-8 flex items-start gap-3">
        <Icon name="GiftIcon" size={24} className="text-primary shrink-0" />
        <p className="text-foreground text-base leading-relaxed">
          <strong className="font-700">Free trial:</strong> 30 days of Pro, no payment needed
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {sanwaroPlans.map((plan) => (
          <article key={plan.name} className="bg-card border border-border rounded-[32px] p-8 md:p-10 shadow-card-hover">
            <h3 className="inline-flex rounded-full bg-muted px-3 py-1 mb-4 text-xs font-700 text-muted-foreground uppercase tracking-widest">
              Sanwaro {plan.name}
            </h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-5xl font-800 text-foreground">{formatRupees(plan.monthly)}</span>
              <span className="text-muted-foreground text-base font-500 mb-1.5">/month</span>
            </div>
            <p className="text-foreground text-base font-600 mb-8">or {formatRupees(plan.yearly)}/year</p>
            <div className="space-y-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground text-sm leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mt-8">
        Payments are made online via Razorpay (UPI, cards, net banking). Plans are paid in advance and do not renew automatically.
      </p>
    </>
  );
}
