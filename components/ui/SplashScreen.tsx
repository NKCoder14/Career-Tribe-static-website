"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function SplashScreen() {
  const [stage, setStage] = useState<"initial" | "animate" | "exit" | "hidden">("initial");

  useEffect(() => {
    const t1 = setTimeout(() => setStage("animate"), 100);
    const t2 = setTimeout(() => setStage("exit"), 1800);
    const t3 = setTimeout(() => setStage("hidden"), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (stage === "hidden") return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-gold md:hidden",
        "transition-transform duration-700 ease-in-out origin-center",
        stage === "exit" && "scale-y-0"
      )}>
      <div
        className={cn(
          "transition-all duration-700 ease-out transform",
          stage === "initial" ? "translate-y-20 opacity-0" : "translate-y-0 opacity-100",
          stage === "exit" && "opacity-0 scale-75"
        )}>
        <div className="relative h-48 w-48 overflow-hidden rounded-full bg-white flex items-center justify-center shadow-lg">
          <Image
            src="/logo.png"
            alt="Career Tribe Logo"
            fill
            className="object-contain p-4"
            priority />
        </div>
      </div>
    </div>
  );
}