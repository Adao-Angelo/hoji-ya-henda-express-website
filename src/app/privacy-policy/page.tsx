import type { Metadata } from "next";

import { Footer } from "@/components/site/footer";
import { PrivacyView } from "@/components/site/privacy-view";

export const metadata: Metadata = {
  title: "Privacy Policy — Hoji Ya Henda Express",
  description:
    "How Hoji ya Henda Express collects, uses and protects your information. Available in English and Portuguese.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyView />
      <Footer base="/" />
    </>
  );
}
