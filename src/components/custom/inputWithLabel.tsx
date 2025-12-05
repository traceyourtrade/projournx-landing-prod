import React from "react";

import { cn } from "@/lib/utils";

interface InputWithLabel {
  label?: string;
  wrapperClass?: string;
  labelClassName?: string;
  className?: string;
  required?: boolean;
  type?:
    | "text"
    | "email"
    | "number"
    | "password"
    | "radio"
    | "checkbox"
    | "date"
    | "tel"
    | "url";
  [x: string]: any;
}

const InputWithLabel = ({
  label,
  type,
  wrapperClass,
  labelClassName,
  className,
  required,
  ...props
}: InputWithLabel) => {
  const id = label?.toLowerCase().split(" ").join("-");

  if (type === "radio" || type === "checkbox") {
    return (
      <OptionInput
        id={id}
        type={type}
        label={label}
        wrapperClass={wrapperClass}
        labelClassName={labelClassName}
        className={className}
        required={required}
        {...props}
      />
    );
  }

  return (
    <div className={cn("flex flex-col w-full text-[12px]", wrapperClass)}>
      <label
        className={cn("text-[12px] text-white/60", labelClassName)}
        htmlFor={id}
      >
        {label}
        {required && "*"}
      </label>
      <input
        type={type || "text"}
        className={cn(
          "p-2 focus:outline-0 hover:outline-0 transition-all duration-300 ease-in \
            border-b-2 focus:border-white px-0 placeholder:text-sm \
            placeholder:text-white bg-transparent text-[12px] -mt-2",
          className
        )}
        id={id}
        {...props}
      />
    </div>
  );
};

export default InputWithLabel;

interface OptionInput extends InputWithLabel {
  id?: string;
  type: "radio" | "checkbox";
}

const OptionInput = ({
  id,
  label,
  type,
  wrapperClass,
  labelClassName,
  className,
  required,
  ...props
}: OptionInput) => {
  return (
    <div className={cn("flex w-full gap-1 text-[12px]", wrapperClass)}>
      <input
        type={type}
        className={cn(
          "p-2 focus:outline-0 hover:outline-0 transition-all duration-300 ease-in \
            border-b-2 focus:border-white px-0placeholder:text-sm bg-transparent text-[12px] \
            accent-secondary ",
          className
        )}
        id={id}
        {...props}
      />
      <label
        className={cn("text-[12px] text-white/90 ", labelClassName)}
        htmlFor={id}
      >
        {label}
        {required && "*"}
      </label>
    </div>
  );
};
