export type AnalyticsData = {
  key: string;
  description: string;
  value: number;
  symbol: string;
  color: "text-green-600" | "text-secondary"
}

export const analyticsData: AnalyticsData[] = [
  {
    key: "active_trades",
    description: "Active Trades",
    value: 5,
    symbol: "k+",
    color: "text-secondary"
  },
  {
    key: "beter_perfomance",
    description: "Beter Perfomance after journaling",
    value: 32,
    symbol: "%",
    color: "text-green-600"
  },
  {
    key: "trades_journaled",
    description: "Trades Journaled",
    value: 10,
    symbol: "k+",
    color: "text-secondary"
  }
] as const


export const getAllAtOncePlace = [
  {
    title: "Analytics",
    image: "/images/getAllAtOnePlace/1.png"
  },
  {
    title: "Notebooks",
    image: "/images/getAllAtOnePlace/1.png"
  },
  {
    title: "Backtesting",
    image: "/images/getAllAtOnePlace/1.png"
  },
  {
    title: "Journal",
    image: "/images/getAllAtOnePlace/1.png"
  },
  {
    title: "Education",
    image: "/images/dashboard_screen.png"
  },
] as const;


export const tradeYourTradeFeatures = [
  {
    title: "Instant Trade",
    subtitle: "Replay mode",
    description: "1) Relive and analyze the past with Replay mode. Click back to a specific date and experience price action as it unfolded, allowing you to internalize key events and refine your trading strategy",
    image: "/images/features/InstantTrade.png"
  },
  {
    title: "Detailed Reports",
    subtitle: "Replay mode",
    description: "2) Relive and analyze the past with Replay mode. Click back to a specific date and experience price action as it unfolded, allowing you to internalize key events and refine your trading strategy",
    image: "/images/features/InstantTrade.png"
  },
  {
    title: "Trade Journal",
    subtitle: "Replay mode",
    description: "3) Relive and analyze the past with Replay mode. Click back to a specific date and experience price action as it unfolded, allowing you to internalize key events and refine your trading strategy",
    image: "/images/features/InstantTrade.png"
  },
  {
    title: "Economic Calander",
    subtitle: "Replay mode",
    description: "4) Relive and analyze the past with Replay mode. Click back to a specific date and experience price action as it unfolded, allowing you to internalize key events and refine your trading strategy",
    image: "/images/features/InstantTrade.png"
  },
  {
    title: "Perfomance Analytics",
    subtitle: "Replay mode",
    description: "5) Relive and analyze the past with Replay mode. Click back to a specific date and experience price action as it unfolded, allowing you to internalize key events and refine your trading strategy",
    image: "/images/features/InstantTrade.png"
  },
  {
    title: "P&L tracker",
    subtitle: "Replay mode",
    description: "6) Relive and analyze the past with Replay mode. Click back to a specific date and experience price action as it unfolded, allowing you to internalize key events and refine your trading strategy",
    image: "/images/features/InstantTrade.png"
  },
] as const


export const testimonials = [
  {
    key: "testimonal1",
    user: {
      name: "Jane Doe",
      role: "Professional Trader",
      avatar: "https://github.com/shadcn.png",
      location: "New York, USA",
    },
    content: "ProJournX completely transformed my trading. I went from a 45% win rate to 78% in just 3 months. The AI insights are incredible.",
    rating: 5,
    card: {
      title: "Revolutionized Trading Experience",
      value: "+40%",
      timeframe: "in 3 months",
    }
  },
  {
    key: "testimonal2",
    user: {
      name: "Jane Doe",
      role: "Professional Trader",
      avatar: "/avatars/jane_doe.png",
      location: "New York, USA",
    },
    content: "ProJournX completely transformed my trading. I went from a 45% win rate to 78% in just 3 months. The AI insights are incredible.",
    rating: 3,
    card: {
      title: "Revolutionized Trading Experience",
      value: "+40%",
      timeframe: "in 3 months",
    }
  },
  {
    key: "testimonal3",
    user: {
      name: "Jane Doe",
      role: "Professional Trader",
      avatar: "/avatars/jane_doe.png",
      location: "New York, USA",
    },
    content: "ProJournX completely transformed my trading. I went from a 45% win rate to 78% in just 3 months. The AI insights are incredible.",
    rating: 5,
    card: {
      title: "Revolutionized Trading Experience",
      value: "+40%",
      timeframe: "in 3 months",
    }
  },
  {
    key: "testimonal4",
    user: {
      name: "Jane Doe",
      role: "Professional Trader",
      avatar: "/avatars/jane_doe.png",
      location: "New York, USA",
    },
    content: "ProJournX completely transformed my trading. I went from a 45% win rate to 78% in just 3 months. The AI insights are incredible.",
    rating: 5,
    card: {
      title: "Revolutionized Trading Experience",
      value: "+40%",
      timeframe: "in 3 months",
    }
  },
  {
    key: "testimonal5",
    user: {
      name: "Jane Doe",
      role: "Professional Trader",
      avatar: "/avatars/jane_doe.png",
      location: "New York, USA",
    },
    content: "ProJournX completely transformed my trading. I went from a 45% win rate to 78% in just 3 months. The AI insights are incredible.",
    rating: 5,
    card: {
      title: "Revolutionized Trading Experience",
      value: "+40%",
      timeframe: "in 3 months",
    }
  },
] as const;


export type GetAllAtOncePlace = typeof getAllAtOncePlace[number];
export type TradeYourTradeFeatures = typeof tradeYourTradeFeatures[number];
export type Testimonial = typeof testimonials[number];