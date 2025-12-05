export const pillInformation: PillInformationType = {
  pillText: "Interactive Demo",
  highlight: {
    left: "See ProJournX ",
    right: "In Action"
  },
  description: "Explore our powerful dashboard features that help traders make better decisions and improve their performance consistently."
}

export const notebookSlides = [
  {
    id: 1,
    title: "Notebook",
    description:
      "Track your win rate, profit/loss, risk-reward ratios, and identify your most profitable trading patterns.",
    features: [
      "Win Rate Analysis",
      "Risk Metrics",
      "P&L Tracking",
      "Performance Trends",
    ],
    image: "/images/dashboard_screen.png",
  },
  {
    id: 2,
    title: "Analytics Dashboard",
    description:
      "Advanced analytics and insights to optimize your trading performance with real-time data visualization.",
    features: [
      "Real-time Charts",
      "Trade Analytics",
      "Risk Assessment",
      "Portfolio Overview",
    ],
    image: "/images/dashboard_screen.png",
  },
  {
    id: 3,
    title: "Strategy Builder",
    description:
      "Create, test, and refine your trading strategies with our comprehensive backtesting tools.",
    features: [
      "Strategy Creation",
      "Backtesting Engine",
      "Performance Metrics",
      "Strategy Optimization",
    ],
    image: "/images/background_gradient.png",
  },
  {
    id: 4,
    title: "Strategy Builder",
    description:
      "Create, test, and refine your trading strategies with our comprehensive backtesting tools.",
    features: [
      "Strategy Creation",
      "Backtesting Engine",
      "Performance Metrics",
      "Strategy Optimization",
    ],
    image: "/images/background_gradient.png",
  },
] as const;

export type NotebookSlide = typeof notebookSlides[number];