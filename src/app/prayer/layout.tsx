import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Prayer Requests | Stadium Road Chapel, Alice TX",
  description:
    "Share your prayer request with Stadium Road Chapel in Alice, Texas. Every request is held in confidence. You may submit anonymously. We are here for you.",
  alternates: { canonical: `${SITE_URL}/prayer` },
};

export default function PrayerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
