import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Road.Map Portfolio | Shubham Ghodasara",
  description:
    "A portfolio built like a road trip — driving through code, one milestone at a time. Explore the journey of Shubham Ghodasara, an aspiring IT professional and full-stack developer.",
  keywords: [
    "Shubham Ghodasara",
    "portfolio",
    "full-stack developer",
    "IT professional",
    "web developer",
    "React",
    "Next.js",
    "roadmap",
  ],
  openGraph: {
    title: "Road.Map Portfolio | Shubham Ghodasara",
    description:
      "A portfolio built like a road trip — driving through code, one milestone at a time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
