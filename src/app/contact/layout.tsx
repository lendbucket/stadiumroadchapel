import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us in Alice, TX | Stadium Road Chapel",
  description:
    "Contact Stadium Road Chapel in Alice, Texas. Send a message, sign up for chapel build updates, submit a prayer request, or find our mailing address and phone number.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact Us in Alice, TX | Stadium Road Chapel",
    description:
      "Contact Stadium Road Chapel in Alice, Texas. Send a message, sign up for chapel build updates, submit a prayer request, or find our mailing address and phone number.",
    url: `${SITE_URL}/contact`,
  },
  twitter: {
    card: "summary",
    title: "Contact Us in Alice, TX | Stadium Road Chapel",
    description:
      "Contact Stadium Road Chapel in Alice, Texas. Send a message, sign up for chapel build updates, submit a prayer request, or find our mailing address and phone number.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
