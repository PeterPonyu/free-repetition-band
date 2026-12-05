import type { Metadata } from "next";

import { atkinson, fraunces } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free-repetition band: repeated data in small transformers",
  description:
    "How many passes over the same data a small transformer can take before its held-out loss falls behind training on fresh data, with the code and run logs to rebuild every figure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${atkinson.variable}`}>
      <body>{children}</body>
    </html>
  );
}
