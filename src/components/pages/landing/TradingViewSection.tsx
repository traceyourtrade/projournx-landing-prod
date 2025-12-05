import React from "react";
import TradingViewWidget from "./TradingViewWidget";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@radix-ui/react-accordion";

import { GlowingEffect } from "@/components/ui/glowing-effect";
import { ShineBorder } from "@/components/ui/shineBorder";
import { ChevronDown } from "lucide-react";

import { tradingView } from "@/helpers/constants";

const shineColor = ["#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#FFF", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#00B7EB", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9", "#9054F9"]

const TradingViewSection = () => {
  return (
    <>
    </>
    // <section className="hidden md:flex h-[90svh] p-12 gap-12">
    //   <div className="w-3/4 flex flex-col gap-4">
    //     <TradingViewWidget
    //       className="h-full w-full rounded-lg relative overflow-hidden border-2"
    //       widgetStyle={{ height: "100%", width: "100%" }}
    //     >
    //       <GlowingEffect
    //         spread={40}
    //         glow={true}
    //         disabled={false}
    //         proximity={64}
    //         inactiveZone={0.1}
    //         borderWidth={3}
    //       />
    //     </TradingViewWidget>
    //     <p>
    //       Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste aliquid
    //       vel cumque voluptate quae quas in placeat eaque officiis veritatis
    //       expedita, voluptas quisquam est assumenda, inventore magni adipisci
    //       rerum. Corrupti consequatur rem quae et, magnam expedita! Non magni
    //       similique nulla dolor distinctio quam, facere minus, pariatur quo
    //       consectetur earum molestiae.
    //     </p>
    //     <p>
    //       Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste aliquid
    //       vel cumque voluptate quae quas in placeat eaque officiis veritatis
    //       expedita, voluptas quisquam est assumenda, inventore magni adipisci
    //       rerum. Corrupti consequatur rem quae et, magnam expedita! Non magni
    //       similique nulla dolor distinctio quam, facere minus, pariatur quo
    //       consectetur earum molestiae.
    //     </p>
    //   </div>
    //   <div className="w-1/2">
    //     <Accordion
    //       type="single"
    //       collapsible
    //       className="w-full flex flex-col gap-4"
    //       defaultValue="item-1"
    //     >
    //       {tradingView?.map((tradingViewData: TradingView, index: number) => (
    //         <AccordionItem
    //           key={index + tradingViewData?.id}
    //           value={index + tradingViewData?.id}
    //           className="bg-white/10 rounded-xl relative p-0"
    //         >
    //           <ShineBorder
    //             duration={0}
    //             borderWidth={2}
    //             shineColor={shineColor}
    //           />
    //           <AccordionTrigger className="flex p-4 items-center relative w-full group justify-between cursor-pointer">
    //             <div className="flex items-center gap-4">
    //               <span className="bg-primary w-12 h-12 p-3 rounded-full flex justify-center items-center">
    //                 <tradingViewData.icon />
    //               </span>
    //               {tradingViewData?.title}
    //             </div>
    //             <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
    //           </AccordionTrigger>
    //           <AccordionContent className="px-4 py-2 text-sm">
    //             {tradingViewData?.description}
    //           </AccordionContent>
    //         </AccordionItem>
    //       ))}
    //     </Accordion>
    //   </div>
    // </section>
  );
};

export default TradingViewSection;