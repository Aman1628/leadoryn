import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leadoryn — Find Better Leads. Build Better Business.",
  description:
    "B2B business lead generation and verified lead data services for India and international markets.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#05070d] text-[#e6edf7] antialiased">
        {children}
      </body>
    </html>
  );
}
