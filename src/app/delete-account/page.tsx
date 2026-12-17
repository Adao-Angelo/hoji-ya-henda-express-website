import type { Metadata } from "next";

import { DeleteGuideView } from "@/components/site/delete-guide/delete-guide-view";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Delete your account — Hoji Ya Henda Express",
  description:
    "Step-by-step guide to delete your Hoji ya Henda Express account and data in the app. Available in English and Portuguese.",
};

export default function DeleteAccountPage() {
  return (
    <>
      <DeleteGuideView />
      <Footer base="/" />
    </>
  );
}
