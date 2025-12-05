import Link from "next/link"
import { cn } from "@/lib/utils"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  href?: string
  disabled?: boolean
}

export function MdxCard({
  href,
  className,
  children,
  disabled,
  ...props
}: CardProps) {
  return (
    <div className="my-6">
      <div className="p-[1px] rounded-xl bg-gradient-to-br from-white/20 via-blue-400/30 via-purple-400/30 to-purple-600/40 hover:from-white/40 hover:via-blue-400/50 hover:to-purple-600/60 transition-all duration-300">
        <div
          className={cn(
            "group relative bg-black/90 hover:bg-black/80 rounded-xl p-6 transition-all duration-300",
            disabled && "cursor-not-allowed opacity-60",
            className
          )}
          {...props}
        >
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-2 [&>h3]:!mt-0 [&>h3]:text-blue-200 [&>h4]:!mt-0 [&>h4]:text-blue-300 [&>p]:text-gray-300">
              {children}
            </div>
          </div>
          {href && (
            <Link href={disabled ? "#" : href} className="absolute inset-0">
              <span className="sr-only">View</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}