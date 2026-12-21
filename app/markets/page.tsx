import type { Metadata } from "next";
import MarketsClient from "@/components/MarketsClient";

export const metadata: Metadata = {
  title: "Markets",
  description: "Spot market scanner and OHLC candle explorer for BTC, ETH, and SOL.",
};

export default function MarketsPage() {
  return <MarketsClient />;
}
