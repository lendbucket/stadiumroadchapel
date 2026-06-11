import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Volunteer in Alice TX | Stadium Road Chapel",
  description:
    "Sign up to volunteer for the Stadium Road Chapel build in Alice, Texas. We need people with all kinds of skills and availability.",
  alternates: { canonical: `${SITE_URL}/volunteer` },
};

export default function VolunteerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
