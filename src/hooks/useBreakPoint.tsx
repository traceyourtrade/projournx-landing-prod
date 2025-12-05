"use client";

import * as React from "react"

const TABLET_BREAKPOINT = 1024
const MOBILE_BREAKPOINT = 768

export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = React.useState<"mobile" | "tablet" | "desktop">("desktop")

  React.useEffect(() => {
    const calcBreakpoint = () => {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        setBreakpoint("mobile")
      } else if (window.innerWidth < TABLET_BREAKPOINT) {
        setBreakpoint("tablet")
      } else {
        setBreakpoint("desktop")
      }
    }

    calcBreakpoint()

    window.addEventListener("resize", calcBreakpoint)
    return () => window.removeEventListener("resize", calcBreakpoint)
  }, [])

  return breakpoint
}
