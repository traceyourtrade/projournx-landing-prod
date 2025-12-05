export const pillInformation: PillInformationType = {
  pillText: "How It Works",
  highlight: {
    left: "Start Journaling in ",
    right: "4 Simple Steps"
  },
  description: "From setup to optimization, ProJournX makes it effortless to track, analyze, and improve your trading performance."
}

export const howItWorks = [
  {
    id: "connect_your_broker",
    title: "Connect Your Broker",
    description: "Securely link your trading account in under 2 minutes. We support 50+ major brokers including TD Ameritrade, Interactive Brokers, MT4/MT5, and more.",
    pointers: ["256-bit encryption", "Read-only access", "Real-time sync"]
  },
  {
    id: "cuto_log_your_trades",
    title: "Auto-Log Your Trades",
    description: "Every trade is automatically imported and categorized. Add notes, screenshots, and market context to build your comprehensive trading journal.",
    pointers: ["Automatic categorization", "Custom tags", "Custom tags"]
  },
  {
    id: "analyze_performance",
    title: "Analyze Performance",
    description: "Get instant insights into your win rate, risk-reward ratios, best trading times, and performance trends. Identify what's working and what isn't.",
    pointers: ["Advanced analytics", "Advanced analytics", "Trend analysis"]
  },
  {
    id: "improve_and_optimize",
    title: "Improve & Optimize",
    description: "Use AI-powered suggestions and backtesting tools to refine your strategy. Set goals, track progress, and consistently improve your trading results.",
    pointers: ["AI recommendations", "Goal tracking", "Strategy optimization"]
  },
] as const;

export type HowItWorks = typeof howItWorks[number];