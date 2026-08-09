import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Get a Free Quote | Protech Software Solutions",
  description: "Request a free quote for custom software, websites, mobile apps and AI products. Fast response within 24 hours.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
