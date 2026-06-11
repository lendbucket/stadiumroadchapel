import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Give | Stadium Road Chapel, Alice TX",
  description:
    "Give to Stadium Road Chapel in Alice, Texas. One-time or monthly gifts go directly toward building a chapel across from the new Alice Memorial Stadium. Give online or by check.",
  alternates: { canonical: `${SITE_URL}/donate` },
};

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
