import React from "react";
import {
  DollarSign,
  Target,
  Clock,
  Lightbulb,
  BrainCircuit,
  Check,
  ChartLine,
  ArrowRight,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { GlowingButton } from "@/components/custom";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

// Data model representing each comparison row
interface CompareRow {
  key: string;
  icon: React.ReactNode;
  others: React.ReactNode;
  oursPrimary: React.ReactNode;
  oursSecondary?: React.ReactNode;
}

const rows: CompareRow[] = [
  {
    key: "Pricing",
    icon: <DollarSign className="size-4" />,
    others: <span className="line-through opacity-60">3,599/month</span>,
    oursPrimary: <span className="font-medium text-[13px]">499/month</span>,
    oursSecondary: (
      <span className="text-[11px] text-orange-300/90 font-medium">
        75% more affordable
      </span>
    ),
  },
  {
    key: "Broker Support",
    icon: <Target className="size-4" strokeWidth={2.5} />,
    others: <span className="opacity-60 line-through">12 brokers</span>,
    oursPrimary: <span className="font-medium text-[13px]">50+ brokers</span>,
    oursSecondary: (
      <span className="text-[11px] text-orange-300/90 font-medium">
        4x more integrations
      </span>
    ),
  },
  {
    key: "Setup Time",
    icon: <Clock className="size-4" strokeWidth={2.5} />,
    others: <span className="opacity-60 line-through">30+ minutes</span>,
    oursPrimary: <span className="font-medium text-[13px]">2 minutes</span>,
    oursSecondary: (
      <span className="text-[11px] text-orange-300/90 font-medium">
        15x faster setup
      </span>
    ),
  },
  {
    key: "UI",
    icon: <Lightbulb className="size-4" strokeWidth={2.5} />,
    others: (
      <span className="opacity-60 line-through">2-3 days to understand</span>
    ),
    oursPrimary: <span className="font-medium text-[13px]">15mins</span>,
    oursSecondary: (
      <span className="text-[11px] text-orange-300/90 font-medium">
        to know everything
      </span>
    ),
  },
  {
    key: "Backtesting",
    icon: <BrainCircuit className="size-4" />,
    others: <span className="opacity-60 line-through">Additional cost</span>,
    oursPrimary: <span className="font-medium text-[13px]">Built-in</span>,
  },
  {
    key: "AI Features",
    icon: <BrainCircuit className="size-4" />,
    others: <span className="opacity-60 line-through">Additional cost</span>,
    oursPrimary: <span className="font-medium text-[13px]">Built-in</span>,
  },
];

const CompareCard: React.FC = () => {
  return (
    <div className="sm:border-0 md:border-2 blured-border rounded-3xl mx-auto w-full max-w-5xl p-6 md:p-8 m-6 flex flex-col gap-8">
      {/* Header */}
      <h3 className="mb-6 text-base font-semibold text-white flex gap-2 items-center">
        Start Growing{" "}
        <span className="text-orange-400 flex gap-2 items-center">
          Your Profits Today <ChartLine size={16} />
        </span>
      </h3>

      {/* Grid wrapper with 3 logical columns; right overlay card sits above ours column */}
      <div className="relative">
        {/* Shared table (background) */}
        <div className="overflow-hidden rounded-xl border-white/10 relative">
          {/* Head row */}
          <div className="grid grid-cols-[180px_minmax(0,1fr)_minmax(0,1fr)] text-left text-[11px] font-medium uppercase tracking-wider">
            <div className="px-4 py-3">Key Benefits</div>
            <div className="px-4 py-3">Others vs.</div>
            <div className="px-4 py-3">
            </div>
          </div>
          <div>
            {rows.map((r, i) => (
              <div
                key={r.key}
                className={cn(
                  "grid grid-cols-[180px_minmax(0,1fr)_minmax(0,1fr)] items-center text-sm relative",
                  i !== rows.length - 1 &&
                    "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-white/8"
                )}
              >
                <div className="flex items-center gap-2 px-4 py-3">
                  <span className="flex size-7 items-center justify-center rounded-md bg-violet-500/15 text-violet-300 ring-1 ring-inset ring-violet-500/30">
                    {r.icon}
                  </span>
                  <span className="text-[13px] text-white/85 font-medium tracking-wide">
                    {r.key}
                  </span>
                </div>
                <div className="px-4 py-3 text-[13px] text-white/65">
                  {r.others}
                </div>
                <div className="px-4 py-3 text-[13px] text-white/85 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="flex justify-center items-center bg-orange-500 rounded-full">
                      <Check className="size-4 text-white" />
                    </span>
                    <div className="leading-tight flex gap-2">
                      {r.oursPrimary}
                      {r.oursSecondary && (
                        <div className="font-medium leading-tight">
                          {r.oursSecondary}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overlay brand card anchored to right, above rows (only for larger screens) */}
      </div>
          <div className="hidden pointer-events-none absolute right-[60px] px-8 w-[min(65%,400px)] rounded-4xl ring-1 h-[80%] overflow-hidden -z-2 p-5 lg:flex flex-col">
            <div className="h-24 w-auto flex-col-center">
              <img
                src="/images/logo3.png"
                alt="ProJournX Logo"
                className="h-6 w-auto"
              />
            </div>
            <BackgroundGradientAnimation
              containerClassName="rounded-xl opacity-30 w-full h-full -z-1  rounded-4xl"
              gradientBackgroundStart="#FFF"
              gradientBackgroundEnd="#EEE"
              size="20%"
            >
            </BackgroundGradientAnimation>
          </div>

      {/* CTA Button bottom-left */}
      <div className="mt-12 self-center">
        <GlowingButton
          size="sm"
          shadowColor="white"
          icon={<ArrowRight />}
          iconPosition="right"
        >
          Experience 3 Days Free
        </GlowingButton>
      </div>
    </div>
  );
};

export default CompareCard;
