import React from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrokerCardProps {
  broker: BrokersData;
}

export default function BrokerCard({ broker }: BrokerCardProps) {
  return (
    <div
      className={cn(
        "flex justify-between align-center p-[1px] rounded-xl flex-grow",
        "bg-linear-to-br from-white via-[#98FFCEAD] via-[#3771C8] to-[#7E69FF]"
      )}
    >
      <div className="p-4 rounded-xl border border-border bg-card text-card-foreground shadow-sm z-1 w-full h-full flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-lg">{broker.name}</h3>
        </div>
        <ul className="flex flex-col gap-2 mb-4 flex-grow">
          {broker.features.map((feat, _index) => (
            <div key={feat} className="flex justify-start gap-2 align-center">
              <Check
                className="p-1 bg-primary rounded-full text-white"
                size={18}
              />
              <span className="text-[14px] font-semibold">{feat}</span>
            </div>
          ))}
        </ul>
        <div className="flex gap-2 flex-wrap">
          {broker.actions.map((a) => (
            <Button
              key={a.label}
              variant="ghost"
              className="text-xs py-1 h-8 bg-transparent
              border-1 rounded-2xl
              "
            >
              {a.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
