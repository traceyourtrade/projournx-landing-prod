'use client';

import * as React from "react"
import Image from "next/image"
import { useMDXComponent } from "next-contentlayer/hooks"

import { cn } from "@/lib/utils"
import { Callout } from "@/components/callout"
import { MdxCard } from "@/components/mdx-card"

const components = {
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className={cn(
        "mt-2 scroll-m-20 text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent",
        className
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "mt-10 scroll-m-20 border-b border-gradient-to-r from-blue-400/30 to-purple-400/30 pb-2 text-3xl font-semibold tracking-tight first:mt-0 text-blue-100",
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "mt-8 scroll-m-20 text-2xl font-semibold tracking-tight text-blue-200",
        className
      )}
      {...props}
    />
  ),
  h4: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className={cn(
        "mt-8 scroll-m-20 text-xl font-semibold tracking-tight text-blue-300",
        className
      )}
      {...props}
    />
  ),
  h5: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5
      className={cn(
        "mt-8 scroll-m-20 text-lg font-semibold tracking-tight text-blue-300",
        className
      )}
      {...props}
    />
  ),
  h6: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h6
      className={cn(
        "mt-8 scroll-m-20 text-base font-semibold tracking-tight text-blue-300",
        className
      )}
      {...props}
    />
  ),
  a: ({ className, ...props }: React.HTMLAttributes<HTMLAnchorElement>) => (
    <a
      className={cn(
        "font-medium text-blue-400 hover:text-blue-300 underline underline-offset-4 transition-colors duration-200", 
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn("leading-7 text-gray-300 [&:not(:first-child)]:mt-6", className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn("my-6 ml-6 list-disc text-gray-300", className)} {...props} />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ol className={cn("my-6 ml-6 list-decimal text-gray-300", className)} {...props} />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className={cn("mt-2", className)} {...props} />
  ),
  blockquote: ({ className, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <div className="p-[1px] rounded-lg bg-gradient-to-r from-blue-400/30 to-purple-400/30 my-6">
      <blockquote
        className={cn(
          "bg-black/50 rounded-lg p-4 border-l-4 border-blue-400 italic text-blue-100 [&>*]:text-blue-200",
          className
        )}
        {...props}
      />
    </div>
  ),
  img: ({
    className,
    alt,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <div className="p-[1px] rounded-lg bg-gradient-to-r from-white/20 to-gray-400/30 my-6">
      <div className="bg-black/30 rounded-lg p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          className={cn("rounded-md w-full object-cover", className)} 
          alt={alt} 
          {...props} 
        />
      </div>
    </div>
  ),
  hr: ({ ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-8 border-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" {...props} />
  ),
  table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-y-auto">
      <div className="p-[1px] rounded-lg bg-gradient-to-r from-blue-400/30 to-purple-400/30">
        <div className="bg-black/80 rounded-lg p-1">
          <table className={cn("w-full", className)} {...props} />
        </div>
      </div>
    </div>
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr
      className={cn("m-0 border-t border-gray-700/50 p-0 even:bg-gray-800/30", className)}
      {...props}
    />
  ),
  th: ({ className, ...props }: React.HTMLAttributes<HTMLTableHeaderCellElement>) => (
    <th
      className={cn(
        "border border-gray-700/50 px-4 py-2 text-left font-bold text-blue-200 bg-gray-800/50 [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className={cn(
        "border border-gray-700/50 px-4 py-2 text-left text-gray-300 [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <div className="p-[1px] rounded-lg bg-gradient-to-r from-blue-400/30 to-purple-400/30 my-6">
      <pre
        className={cn(
          "overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm",
          className
        )}
        {...props}
      />
    </div>
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <code
      className={cn(
        "relative rounded bg-transparent px-[0.3rem] py-[0.2rem] font-mono text-sm text-blue-200",
        className
      )}
      {...props}
    />
  ),
  Image,
  Callout,
  Card: MdxCard,
}

interface MdxProps {
  code: string
}

export function Mdx({ code }: MdxProps) {
  const Component = useMDXComponent(code)

  return (
    <div className="mdx">
      <Component components={components} />
    </div>
  )
}