import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dhanvardini Rajendran — Data Engineer & AI Builder",
  description:
    "Portfolio of Dhanvardini Rajendran — Data Engineer with 2.5 years at Optum, AWS certified twice, builder of multi-agent AI systems and cloud-native data pipelines.",
  keywords: ["Data Engineer", "Analytics Engineer", "AI Engineer", "Snowflake", "LangGraph", "AWS"],
  openGraph: {
    title: "Dhanvardini Rajendran — Data Engineer & AI Builder",
    description:
      "Data Engineer with 2.5 years at Optum, 9 LangGraph agents, AWS certified × 2. Graduating Northeastern May 2026.",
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
