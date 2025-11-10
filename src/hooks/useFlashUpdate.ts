"use client";
import { useEffect, useState, useRef } from "react";

/**
 * useFlashUpdate - triggers a background color flash when a value changes
 */
export function useFlashUpdate(value: number) {
  const [flashColor, setFlashColor] = useState<string | null>(null);
  const prevValue = useRef<number>(value);

  useEffect(() => {
    if (value !== prevValue.current) {
      const isIncrease = value > prevValue.current;
      setFlashColor(isIncrease ? "bg-green-200" : "bg-red-200");

      const timer = setTimeout(() => setFlashColor(null), 600);
      prevValue.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return flashColor;
}
