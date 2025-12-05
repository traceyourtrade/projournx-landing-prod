import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { div } from "framer-motion/client";
import { Check, X } from "lucide-react";

interface PricingCardProps {
  plan: PricingPlans;
  isYearly: boolean;
}

export const PricingCard = ({ plan, isYearly }: PricingCardProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col p-8 rounded-xl shadow-lg border-white border-1 w-full lg:max-w-[300px]",
        plan.isFeatured
          ? "bg-gradient-to-b from-purple-800 to-black text-white md:scale-110 z-1"
          : "border blured-border z-0",
      )}
    >
      {plan.isFeatured && (
        <span className="absolute top-0 right-0 m-4 py-1 px-3 rounded-full text-xs font-semibold bg-secondary ">
          Most Popular
        </span>
      )}
      <div className="flex gap-1 flex-col items-start text-left mb-6">
        <h3 className="text-2xl font-bold inline-block">{plan.type}</h3>
        <p className="text-[12px] text-white/60">{plan.description}</p>
        <p className="text-3xl font-extrabold flex align-center gap-2">
          <span>
            ${Math.floor(isYearly ? plan.price.yearly : plan.price.monthly)}
          </span>
          <span className="text-lg text-white/60 font-normal">/{isYearly ? "year" : "month"}</span>
        </p>
      </div>
      <ul className="space-y-3 mb-8 w-full text-left">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            {feature.isAvailable ? (
              <Check className="bg-primary rounded-full p-[3px]" size={16} />
            ) : (
              <X className="bg-red-500 mt-1 rounded-full p-[3px]" size={16} />
            )}
            <span className="text-sm">{feature.label}</span>
          </li>
        ))}
      </ul>
      <Button
        variant={plan.isFeatured ? "secondary" : "default"}
        className={cn("mt-auto w-full text-white rounded-lg", plan.isFeatured ? "bg-secondary" : "bg-primary/60")}
      >
        Choose Plan
      </Button>
    </div>
  )
}
