"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useFlashUpdate } from "@/hooks/useFlashUpdate";

interface TokenCardProps {
  token: {
    name: string;
    symbol: string;
    price: number;
    volume: number;
  };
}

export default function TokenCard({ token }: TokenCardProps) {
  const flash = useFlashUpdate(token.price);

  return (
    <motion.div
      layout
      className={`p-4 rounded-xl shadow-md bg-white hover:shadow-lg transition-all duration-300 relative overflow-hidden`}
    >
      {/* Flash overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            key={flash}
            className={`absolute inset-0 ${flash}`}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>

      {/* Card content */}
      <div className="relative z-10">
        <h2 className="text-lg font-semibold">{token.name}</h2>
        <p className="text-sm text-gray-500">{token.symbol}</p>
        <p className="text-xl font-bold mt-2 text-gray-800">${token.price.toFixed(2)}</p>
        <p className="text-sm text-gray-400">Vol: {token.volume.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}
