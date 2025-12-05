export const pricingPlans = [
  {
    type: "Basic",
    description: "Start your trading journey with essential tools.",
    price: {
      monthly: 799,
      yearly: 799 * 12 * 0.8
    },
    features: [
      {label: "Access to core trading tools",isAvailable: true},
      { label: "Basic market analysis", isAvailable: true },
      { label: "Limited historical data", isAvailable: true },
      { label: "Email support", isAvailable: true },
      { label: "Standard tutorials", isAvailable: true },
      { label: "Community access", isAvailable: true },
      { label: "No advanced charting tools", isAvailable: false },
      { label: "No real-time market data", isAvailable: false },
    ],
    isFeatured: false,
  },
  {
    type: "Pro",
    description: "Unlock powerful features for serious traders.",
    price: {
      monthly: 1399,
      yearly: 1399 * 12 * 0.8
    },
    features: [
      {
        label: "All Basic features",
        isAvailable: true
      },
      { label: "Advanced charting tools", isAvailable: true },
      { label: "Real-time market data", isAvailable: true },
      { label: "Detailed trade analytics", isAvailable: true },
      { label: "Priority customer support", isAvailable: true },
      { label: "Webinars and trading guides", isAvailable: true },
      { label: "Exclusive indicators", isAvailable: true },
      { label: "No API access", isAvailable: false },
    ],
    isFeatured: true,
  },
  {
    type: "Enterprise",
    description: "Tailored solutions for professional trading firms.",
    price: {
      monthly: 2999,
      yearly: 2999 * 12 * 0.8
    },
    features: [
      { label: "All Pro features", isAvailable: true },
      { label: "API access", isAvailable: true },
      { label: "Personalized account manager", isAvailable: true },
      { label: "Customizable trading strategies", isAvailable: true },
      { label: "Institutional-grade data", isAvailable: true },
      { label: "Dedicated technical support", isAvailable: true },
      { label: "Private workshops", isAvailable: true },
    ],
    isFeatured: false,
  },
] as const;

export type PricingPlans = typeof pricingPlans[number];
