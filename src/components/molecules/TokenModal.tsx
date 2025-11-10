"use client";
import React from "react";
import { motion } from "framer-motion";
import { Token } from "@/hooks/useMockWebSocket";

interface TokenModalProps {
  token: Token;
  onClose: () => void;
}

export default function TokenModal({ token, onClose }: TokenModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-xl p-6 w-80"
      >
        <h2 className="text-2xl font-bold mb-3">{token.name}</h2>
        <p className="text-gray-600 mb-2">Symbol: {token.symbol}</p>
        <p className="text-gray-600 mb-2">
          Price: ${token.price.toFixed(2)}
        </p>
        <p className="text-gray-600 mb-4">
          Volume: {token.volume.toLocaleString()}
        </p>

        <button
          onClick={onClose}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}