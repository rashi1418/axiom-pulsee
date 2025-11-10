import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  text: string;
  color?: string;
}

export default function Badge({ text, color }: BadgeProps) {
  return (
    <span
      className={cn(
        "px-2 py-1 text-xs font-medium rounded-full",
        color || "bg-zinc-800 text-zinc-300"
      )}
    >
      {text}
    </span>
  );
}
