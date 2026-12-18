import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use Caine Fixology and request a repair.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms explain how Caine Fixology works and what you can expect from us when you request a repair."
      file="terms.md"
    />
  );
}
