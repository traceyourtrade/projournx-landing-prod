import { Button } from "@/components/ui/button";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { ShineBorder } from "@/components/ui/shineBorder";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomSearchBarProps {
  value: string;
  setValue: (value: string) => void;
  onSearch: () => void;
}

export const CustomSearchBar = ({
  value,
  setValue,
  onSearch,
}: CustomSearchBarProps) => {
  return (
    <div
      className={cn(
        "group flex w-full lg:w-2/4 pl-6 pr-4 py-2 border-1 rounded-full relative backdrop-blur-lg",
        {
          "focus-within:[&>span]:opacity-0": value.length > 0,
          "[&>span]:opacity-0": value.length > 0,
        }
      )}
    >
      <ShineBorder
        shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
        borderWidth={1.5}
      />
      <AnimatedGradientText className="absolute left-2 pl-4 top-1/2 transform -translate-y-1/2 pointer-events-none transition-all duration-300 ease-in-out">
        Search for your broker here
      </AnimatedGradientText>
      <input
        type="text"
        className="w-full hover:border-none focus:border-none outline-none bg-transparent placeholder:text-muted-foreground focus:ring-0 focus:outline-0"
        value={value}
        onChange={(e) => setValue?.(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSearch();
          }
        }}
      />
      <Button
        className="bg-primary hover:bg-primary/90 border-0 p-2 rounded-full cursor-pointer scale-95 hover:scale-100 transition-transform"
        onClick={onSearch}
      >
        <Search className="bg-primary text-white font-bold rounded-full" />
      </Button>
    </div>
  );
};
