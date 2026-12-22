import type { Metadata } from "next";
import CareerScroll from "../components/experience/CareerScroll";

export const metadata: Metadata = {
  title: "Experience",
  description: "Robin Sharma's path from enterprise IT support to senior product designer and frontend developer.",
};

export default function ExperiencePage() {
  return <CareerScroll />;
}
