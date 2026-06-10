import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Give to Stadium Road Chapel in Alice, TX",
  description:
    "Support the building of Stadium Road Chapel in Alice, Texas. Give a one-time or monthly gift online or by check. Every dollar builds the foundation.",
  alternates: { canonical: `${SITE_URL}/donate` },
};

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
