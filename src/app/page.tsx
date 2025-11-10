"use client";

import React from "react";
import TokenColumn from "@/components/organisms/TokenColumn";
import { useMockWebSocket } from "@/hooks/useMockWebSocket";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Page() {
  const tokens = useMockWebSocket();

  const newPairs = tokens.slice(0, 5);
  const finalStretch = tokens.slice(2, 7);
  const migrated = tokens.slice(4, 9);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-10">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900 text-center">
        Axiom Pulse
      </h1>

      <div className="flex justify-center mb-10">
        <Tabs defaultValue="newPairs" className="w-full max-w-5xl">
          <TabsList className="flex justify-center mb-6 space-x-4">
            <TabsTrigger value="newPairs">New Pairs</TabsTrigger>
            <TabsTrigger value="finalStretch">Final Stretch</TabsTrigger>
            <TabsTrigger value="migrated">Migrated</TabsTrigger>
          </TabsList>

          <TabsContent value="newPairs">
            <TokenColumn title="New Pairs" tokens={newPairs} />
          </TabsContent>

          <TabsContent value="finalStretch">
            <TokenColumn title="Final Stretch" tokens={finalStretch} />
          </TabsContent>

          <TabsContent value="migrated">
            <TokenColumn title="Migrated" tokens={migrated} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
