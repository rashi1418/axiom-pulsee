"use client";
import React, { useState } from "react";
import TokenCard from "@/components/molecules/TokenCard";
import { Token } from "@/hooks/useMockWebSocket";
import TokenModal from "@/components/molecules/TokenModal";

interface TokenColumnProps {
  title: string;
  tokens: Token[];
}

export default function TokenColumn({ title, tokens }: TokenColumnProps) {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tokens.map((token) => (
          <div key={token.symbol} onClick={() => setSelectedToken(token)}>
            <TokenCard token={token} />
          </div>
        ))}
      </div>

      {selectedToken && (
        <TokenModal token={selectedToken} onClose={() => setSelectedToken(null)} />
      )}
    </div>
  );
}
