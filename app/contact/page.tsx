import type { Metadata } from "next";
import ContactComposer from "../components/contact/ContactComposer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Robin Sharma: product design, UI/UX consulting and frontend development.",
};

export default function ContactPage() {
  return <ContactComposer />;
}
