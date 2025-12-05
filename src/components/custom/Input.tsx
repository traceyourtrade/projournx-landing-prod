import React from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface CustomInputProps extends React.ComponentProps<"input"> {
  icon?: React.ReactNode;
}

const CustomInput = (props: CustomInputProps) => {
  const { icon, ref, className, ...rest } = props;

  return (
    <div className="flex items-center">
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none z-10">
          {icon}
        </div>
        <input
          type="text"
          className={cn("blured-border border border-gray-100/10 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5", icon ? "ps-10" : "ps-4", className)}
          {...rest}
        />
      </div>
    </div>
  );
};

export default CustomInput;
