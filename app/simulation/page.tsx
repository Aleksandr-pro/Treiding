import type { Metadata } from "next";
import ResearchWorkbench from "@/components/ResearchWorkbench";

export const metadata: Metadata = {
  title: "Simulation lab",
  description: "Configure reproducible historical block-bootstrap scenario experiments.",
};

export default function SimulationPage() {
  return <ResearchWorkbench mode="simulation" />;
}
