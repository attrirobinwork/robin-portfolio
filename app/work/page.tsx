import type { Metadata } from "next";
import WorkIndex from "../components/work/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description: "Enterprise platforms, SaaS products and logistics, pharma and retail systems designed by Robin Sharma.",
};

export default function WorkPage() {
  return <WorkIndex />;
}
