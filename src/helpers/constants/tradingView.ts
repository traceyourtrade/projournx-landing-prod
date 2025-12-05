import { 
  GraphIcon,
  BarGraphIcon,
  GrapViewIcon,
  FunnelIcon,
  BookIcon,
  VideReviewIcon,
} from "@/components/common/svgIcons";


export const tradingView = [
  {
    id: "SIMULATED_TRADING",
    title: "Simulated Trading",
    description: "Simulate trading in a risk-free environment to test your trading strategies.",
    icon: GraphIcon,
  },
  {
    id: "BACKTESTING",
    title: "Backtesting",
    description: "Backtest your trading strategies to see how they would have performed in the past.",
    icon: BarGraphIcon,
  },
  {
    id: "RISKMANAGEMENT",
    title: "Risk Management",
    description: "Manage your risk exposure by setting stop losses and take profits.",
    icon: FunnelIcon,
  },
  {
    id: "PERFORMANCEANALYSIS",
    title: "Performance Analysis",
    description: "Analyze your trading performance to see how you can improve.",
    icon: GrapViewIcon,
  },
  {
    id: "STRATEGYDEVELOPMENT",
    title: "Strategy Development",
    description: "Develop your trading strategies with our comprehensive tools.",
    icon: BookIcon,
  },
  {
    id: "TRADINGVIEW",
    title: "TradingView",
    description: "Use TradingView to analyze the market and make trading decisions.",
    icon: VideReviewIcon,
  }
]

export type TradingView = typeof tradingView[number];