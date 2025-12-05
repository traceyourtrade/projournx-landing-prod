import {
  HomeHero,
  HowItWorks,
  Pipeline,
  Features,
  InteractiveDemo,
  TradingViewSection,
  WhyUs,
  TradeStories,
  ReadyToTrade
} from "@/components/pages/landing";

export default function Home() {

  return (

    <div style={{width:"100vw", maxWidth:"1500px", margin:"0 auto"}}>
      <HomeHero />
      <HowItWorks />
      <Pipeline />
      <Features />
      <InteractiveDemo />
      <TradingViewSection />
      <WhyUs />
      <TradeStories />
      <ReadyToTrade />
    </div>
    
  );

}