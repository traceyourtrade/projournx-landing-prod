import { cn } from "@/lib/utils"

interface CalloutProps {
  icon?: string
  children?: React.ReactNode
  type?: "default" | "warning" | "danger" | "info"
}

export function Callout({
  children,
  icon,
  type = "default",
  ...props
}: CalloutProps) {
  const getGradientColors = () => {
    switch (type) {
      case "danger":
        return "from-red-500/30 to-red-600/40";
      case "warning":
        return "from-yellow-500/30 to-orange-500/40";
      case "info":
        return "from-blue-500/30 to-blue-600/40";
      default:
        return "from-gray-400/30 to-gray-500/40";
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "danger":
        return "border-red-400/50";
      case "warning":
        return "border-yellow-400/50";
      case "info":
        return "border-blue-400/50";
      default:
        return "border-gray-400/50";
    }
  };

  const getIconColor = () => {
    switch (type) {
      case "danger":
        return "text-red-300";
      case "warning":
        return "text-yellow-300";
      case "info":
        return "text-blue-300";
      default:
        return "text-gray-300";
    }
  };

  return (
    <div className="my-6">
      <div className={cn("p-[1px] rounded-lg bg-gradient-to-r", getGradientColors())}>
        <div
          className={cn(
            "flex items-start bg-black/80 rounded-lg p-4 border-l-4",
            getBorderColor()
          )}
          {...props}
        >
          {icon && (
            <span className={cn("mr-4 text-2xl", getIconColor())}>
              {icon}
            </span>
          )}
          <div className="text-gray-300 [&>p]:text-gray-300 [&>p]:mt-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}