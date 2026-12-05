import type { Metadata } from "next";
import Document from "@/components/Document";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  ...content.en.meta,
  openGraph: { ...content.en.meta, type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
