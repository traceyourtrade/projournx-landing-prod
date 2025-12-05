declare global {
  type NavLink = import("@/helpers/constants/nav_links").NavLink
  // How It works type
  type HowItWorks = import("@/helpers/constants/howItWorks").HowItWorks
  // Landing page static data types
  type AnalyticsData = import("@/helpers/constants/landingPage").AnalyticsData
  type GetAllAtOncePlace = import("@/helpers/constants/landingPage").GetAllAtOncePlace
  type TradeYourTradeFeatures = import("@/helpers/constants/landingPage").TradeYourTradeFeatures
  type Testimonial = import("@/helpers/constants/landingPage").Testimonial
  // Interactive Demo types
  type NotebookSlide = import("@/helpers/constants/interactiveDemo").NotebookSlide
  type TradingView = import("@/helpers/constants/tradingView").TradingView
  // Why Us types
  type WhyWeExistType = import("@/helpers/constants/aboutWhyWeExist").WhyWeExistType
  // Pricing types
  type PricingPlans = import("@/helpers/constants/pricing").PricingPlans
  // Team Info types
  type TeamData = import("@/helpers/constants/teamInfo").TeamData
  // Brokers types
  type BrokersData = import("@/helpers/constants/brokers").BrokersData
  // Legal page types
  type LegalData = import("@/helpers/constants/legals").LegalData

  // Yup Form Types
  type ContactFormType = import("@/helpers/formValidators/contactForms").ContactFormType

  type TimelineEntry = {
    title: string;
    content: React.ReactNode;
  };
  
  type PillInformationType = {
    pillText: string;
    highlight: {
        left: string;
        right: string;
    };
    description: string;
}
}

export {}