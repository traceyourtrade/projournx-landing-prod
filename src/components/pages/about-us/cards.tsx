import { cn } from "@/lib/utils";
import React from "react";

export const WhyWeExistCard = ({ data }: { data: WhyWeExistType }) => {
  return (
    <div className="p-[1px] rounded-xl max-w-[320px] bg-linear-to-br from-white via-[#98FFCEAD] via-[#3771C8] to-[#7E69FF]">
      <div className="bg-black rounded-xl p-4 h-full">
        <p
          className="inline-block p-2.5 rounded-full
          bg-linear-to-br from-[#5F5C64] to-[#1E1927] mb-2 text-white
          "
        >
          <data.icon className="" />
        </p>
        <h3 className="text-lg font-semibold">{data.title}</h3>
        <p className="text-sm text-muted-foreground">{data.description}</p>
      </div>
    </div>
  );
};

interface TeamsInfoCardsPropsTYpes {
  data: TeamData;
  size?: "small" | "large";
  avatar?: {
    type: "circle" | "gradient";
    className?: string;
  };
}

export const TeamsInfoCards = ({
  data,
  size,
  avatar = { type: "circle" },
}: TeamsInfoCardsPropsTYpes) => {
  return (
    <div
      className={cn("flex flex-col lg:flex-row items-center gap-5 justify-between py-6", {
        "lg:scale-110 px-10": size === "large",
        "lg:scale-90 px-4": size === "small",
      })}
      id="team-card"
    >
      <div
        className={cn("relative px-10 mb-3 lg:mb-0 scale-120", 
          {
            "scale-120": size === "large" || size === "small",
          }
        )}
      >
        <img
          src={data.avatar}
          alt={data.name}
          className={cn(
            "w-32 h-36 object-cover",
            {
              "background-circles": avatar?.type === "circle",
              "background-gradient": avatar?.type === "gradient",
            },
            avatar?.className
          )}
        />
        <div
          className={cn("absolute border-0 translate-x-[-50%] left-[50%] \
            top-[50%] translate-y-[-30%] scale-150 w-20 h-20 rounded-full -z-1",
          {
            "outer-circles": avatar?.type === "circle",
            "outer-circles-gradient": avatar?.type === "gradient",
          }
          )}
        />
      </div>
      <div className="flex flex-col gap-2 text-center lg:text-left">
        <h4 className="text-lg font-bold">{data.name}</h4>
        <p className="text-sm font-bold">{data.role}</p>
        <ul className="list-inside">
          {data.description.map((item, index) => (
            <li key={index} className="text-sm">
              {item}
            </li>
          ))}
        </ul>
        <div className="flex space-x-2 mt-4 justify-center lg:justify-start">
          {data.socials.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:text-secondary
              bg-blue-100 hover:bg-secondary/10 p-1 rounded-full hover:scale-110 transform border border-transparent hover:border-secondary
              transition-all duration-200 ease-in-out font-bold
              "
            >
              {social.icon && <social.icon className="w-4 h-4" />}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
