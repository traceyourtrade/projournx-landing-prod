"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const TableOfContents = ({
  headings,
}: {
  headings: { slug: string; text: string; level: number }[];
}) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            window.history.replaceState(null, "", `#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-80px 0px -80% 0px",
        threshold: 0,
      }
    );

    const headingElements = headings
      .map(({ slug }) => document.getElementById(slug))
      .filter(Boolean);

    headingElements.forEach((element) => element && observer.observe(element));

    return () => observer.disconnect();
  }, [headings]);

  if (!headings || headings.length === 0) return null;

  return (
    <div className="sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto p-1">
      <div className="bg-black/50 rounded-xl p-4 border border-white/10">
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-blue-300">
          On this page
        </h3>
        <nav className="space-y-2">
          {headings.map(({ slug, text, level }) => (
            <a
              key={slug}
              href={`#${slug}`}
              className={cn(
                "block text-sm transition-all duration-200 hover:text-blue-300 py-1 px-2 rounded",
                {
                  "text-blue-400 font-medium bg-blue-400/10": activeId === slug,
                  "text-muted-foreground hover:bg-gray-800/50":
                    activeId !== slug,
                  "ml-0": level === 2,
                  "ml-4": level === 3,
                  "ml-8": level === 4,
                }
              )}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(slug);
                if (element) {
                  const yOffset = -80; // Account for any fixed headers
                  const y =
                    element.getBoundingClientRect().top +
                    window.pageYOffset +
                    yOffset;
                  window.scrollTo({ top: y, behavior: "smooth" });
                }
              }}
            >
              {text}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default TableOfContents;
