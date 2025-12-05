import { GlowingButton, Input } from "@/components/custom";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
} from "@/components/ui/animated-modal";
import { ShineBorder } from "@/components/ui/shineBorder";

import { PlayIcon, GraphLineIcon } from "@/components/common/svgIcons";
import { cn } from "@/lib/utils";

const StatsData = [
  {
    key: "14-days-free-trial",
    label: "14-Days Free Trial",
    color: "before:bg-green-600",
  },
  {
    key: "no-credit-card",
    label: "No Credit Card Required",
    color: "before:bg-green-600",
  },
  {
    key: "cancel-anytime",
    label: "Cancel Anytime",
    color: "before:bg-primary",
  },
] as const;

const ReadyToTrade = () => {
  return (
    <section
      className="flex-col-center lg:p-12 w-full gap-3 px-3"
      id="ready-to-trade"
    >
      <Modal>
        <div
          className="relative overflow-hidden md:overflow-visible
          text-black dark:text-white
          max-h-max w-full lg:max-w-[780px]
        "
        >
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
            <div className="flex gap-6 scale-70 md:scale-100">
              <GlowingButton
                variant="primary"
                size="sm"
                shadowColor="white"
                className="rounded-full px-8 "
                icon={<GraphLineIcon className="text-white mr-2" />}
              >
                <span>Start Free Tiral</span>
              </GlowingButton>
              <ModalTrigger className="overflow-visible p-0 m-0 outline-none">
                <GlowingButton
                  variant="primary"
                  size="sm"
                  shadowColor="transperent"
                  className="text-sm relative text-white rounded-full md:text-md bg-radial from-white/15 to-transparent dark:bg-transparent py-0 px-8 hover:bg-white/10 dark:hover:bg-white/5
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
            </div>
            <div className="flex flex-wrap gap-10 w-full justify-center text-sm text-center my-4">
              {StatsData.map((item) => (
                <span
                  key={item.key}
                  className={cn(
                    "relative text-black dark:text-white before:absolute before:h-[8px] \
                    before:w-[8px] before:top-[50%] before:rounded-full \
                    before:-translate-y-[50%] before:-left-3 md:before:-left-3 lg:before:-left-4",
                    item.color,
                  )}
                >
                  {item.label}
                </span>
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
