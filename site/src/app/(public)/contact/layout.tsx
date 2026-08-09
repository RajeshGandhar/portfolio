import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rajesh Gandhar — open to Full Stack Commerce Engineer roles in eCommerce, marketplace, and commerce-tech companies.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
