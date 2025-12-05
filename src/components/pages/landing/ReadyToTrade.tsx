import { GlowingButton, Input } from "@/components/custom";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
} from "@/components/ui/animated-modal";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { ShineBorder } from "@/components/ui/shineBorder";

import { ArrowRight, Mail } from 'lucide-react';
import { PlayIcon } from "@/components/common/svgIcons";
import { cn } from "@/lib/utils";

const StatsData = [
  {
    key: "trades-analyzed",
    value: "500K+",
    label: "Trades Analyzed",
      color: "text-secondary"
  },
  {
    key: "better-performance",
    value: "32%",
    label: "Better Performance after journaling",
    color: "text-green-600"
  },
  {
    key: "active-traders",
    value: "5K+",
    label: "Active Traders",
    color: "text-secondary"
  }
] as const;

const ReadyToTrade = () => {
  return (
    <section className="flex-col-center lg:p-12 w-full gap-3 px-3" id="ready-to-trade">
      <Modal>
        <div
          className="relative overflow-hidden md:overflow-visible
          text-black dark:text-white
          max-h-max
          w-full lg:max-w-[780px]
          my-10 xl:mx-12
          border-2 border-white/10 bg-white/2.5 rounded-2xl
        "
        >
          <GlowingEffect
            spread={40}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.1}
            borderWidth={3}
          />
          <div className="flex-col-center p-4 gap-6">
            <h2 className="text-4xl font-bold text-center">
              Ready to Trade with
              <br />
              <AnimatedGradientText>Confidence?</AnimatedGradientText>
            </h2>
            <p className="text-sm text-white/60 max-w-2/3 text-center">
              Start journaling with ProJournX and build discipline,
              consistency, and performance.
            </p>
            <ModalTrigger className="overflow-visible p-0 m-0 outline-none">
              <GlowingButton
                variant="primary"
                size="sm"
                shadowColor="transperent"
                className="text-sm relative text-white rounded-full md:text-md bg-black dark:bg-black hover:bg-black dark:hover:bg-black
                  px-12 py-0
                "
                icon={<PlayIcon className="text-primary" />}
              >
                <ShineBorder
                  shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
                  borderWidth={1.5}
                />
                <span>Watch Demo</span>
              </GlowingButton>
            </ModalTrigger>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              <Input icon={<Mail size={18}
                className="text-white/50 h-[40px]"
              />} 
                placeholder="Enter your email"
              />
              <GlowingButton
                variant="primary"
                shadowColor="transperent"
                className="text-sm py-0 h-[40px]"
                iconPosition="right"
                icon={<ArrowRight className="font-thin"/>}
              >
                <span>Start Free Trial</span>
              </GlowingButton>
            </div>
            <hr className="border-white/5 my-3 border-[1px] w-4/5" />
            <div className='flex flex-wrap justify-center md:justify-around gap-8 md:gap-16 lg:gap-24 px-4 w-full'>
              {StatsData.map((data, _index) => (
                  <div
                    className="flex flex-col items-center justify-center text-center"
                    key={_index + data?.key}
                  >
                    <h4 className={cn("text-lg uppercase", data?.color)}>
                      {data?.value}
                    </h4>
                    <p className="text-sm w-30">{data?.label}</p>
                  </div>
              ))}
            </div>
          </div>
        </div>
        <ModalBody>
          <ModalContent>
            <div className="flex justify-center items-center">
              Video will be rendered here
            </div>
          </ModalContent>
        </ModalBody>
      </Modal>
    </section>
  );
};

export default ReadyToTrade;
