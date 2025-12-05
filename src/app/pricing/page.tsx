import React from "react"

import { CardSection } from "@/components/pages/pricing"

export default function PricingPage() {
  return (
    <div className="min-h-screen text-foreground">
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Ready to Level Up Your Trading Game?
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Invest in clarity, consistency, and growth. Your best trades start here.
          </p>
        </div>
        <CardSection />
      </main>
    </div>
  )
}