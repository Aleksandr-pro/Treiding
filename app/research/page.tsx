import type { Metadata } from "next";
import ResearchWorkbench from "@/components/ResearchWorkbench";

export const metadata: Metadata = {
  title: "Research workspace",
  description: "Inspect calculated market indicators and past-only historical analogues.",
};

export default function ResearchPage() {
  return <ResearchWorkbench mode="research" />;
}
