"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PROJECTS } from "@/lib/projects";

export default function ProjectCards() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  return (
    <div className="grid md:grid-cols-3 gap-3">
      {PROJECTS.map((prj) => {
        const isExpanded = expandedProject === prj.slug;
        const isOtherExpanded = expandedProject !== null && expandedProject !== prj.slug;

        return (
          <Link
            key={prj.slug}
            href={`/projects/${prj.slug}`}
            className="block"
            aria-label={`Read more about ${prj.title}`}
          >
            <Card
              className={`overflow-hidden flex flex-col h-full transition-all duration-500 ease-in-out cursor-pointer ${
                isExpanded
                  ? "ring-2 ring-[#E5E1EE] dark:ring-[#E5E1EE]/30 scale-105 shadow-2xl z-50"
                  : isOtherExpanded
                  ? "opacity-40 blur-sm"
                  : ""
              }`}
              onMouseEnter={() => setExpandedProject(prj.slug)}
              onMouseLeave={() => setExpandedProject(null)}
            >
              <CardHeader className="pb-2 min-h-[56px] flex items-center justify-center">
                <CardTitle className="text-base text-center leading-snug">{prj.title}</CardTitle>
              </CardHeader>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800">
                <Image
                  src={prj.img}
                  alt={prj.title}
                  width={1200}
                  height={675}
                  className="w-full h-40 object-cover"
                  priority={false}
                />
              </div>
              <CardContent className="text-sm text-zinc-700 dark:text-zinc-300 flex flex-col h-full">
                <p className="mt-3">{prj.blurb}</p>
                <div className="mt-auto pt-3">
                  <span className="underline">Learn more →</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
