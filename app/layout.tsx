import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dhanvardini Rajendran — Full-Stack Software Engineer",
  description:
    "Portfolio of Dhanvardini Rajendran — Full-Stack Software Engineer with nearly 3 years at Optum building Java & Spring Boot microservices, React interfaces, and event-driven systems. AWS certified × 2, builder of multi-agent AI platforms.",
  keywords: [
    "Full-Stack Software Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Backend Engineer",
    "React",
    "Kafka",
    "AI Engineer",
    "AWS",
  ],
  openGraph: {
    title: "Dhanvardini Rajendran — Full-Stack Software Engineer",
    description:
      "Java & Spring Boot microservices, React, Kafka, Docker/Kubernetes CI/CD, and multi-agent AI systems. ~3 years at Optum, AWS certified × 2. Graduating Northeastern May 2026.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
