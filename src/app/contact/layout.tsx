import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us in Alice, TX | Stadium Road Chapel",
  description:
    "Get in touch with Stadium Road Chapel in Alice, Texas. Send a message, sign up for build updates, or find our mailing address.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
