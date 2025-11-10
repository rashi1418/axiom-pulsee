"use client";
import { useEffect, useState } from "react";

export interface Token {
  name: string;
  symbol: string;
  price: number;
  volume: number;
}

export function useMockWebSocket() {
  const [tokens, setTokens] = useState<Token[]>([
    { name: "Bitcoin", symbol: "BTC", price: 40000, volume: 20000 },
    { name: "Ethereum", symbol: "ETH", price: 2500, volume: 15000 },
    { name: "Solana", symbol: "SOL", price: 100, volume: 5000 },
    { name: "Dogecoin", symbol: "DOGE", price: 0.15, volume: 1200 },
    { name: "Polygon", symbol: "MATIC", price: 1.2, volume: 1800 },
  ]);

  // Simulate price updates every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((prevTokens) =>
        prevTokens.map((t) => ({
          ...t,
          price: +(t.price + (Math.random() - 0.5) * 2).toFixed(2),
        }))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return tokens;
}