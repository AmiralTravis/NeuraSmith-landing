import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "NeuraSmith — AgentOS | Built on Software, Not Hope",
  description:
    "AgentOS is a deterministic AI customer support platform. Unlike black-box chatbots, every decision follows auditable logic. AI handles language. Software handles everything else.",
  keywords: [
    "AI customer support",
    "deterministic chatbot",
    "customer service automation",
    "multilingual support bot",
    "enterprise chatbot",
    "chatbot platform",
    "AI support agent",
    "NeuraSmith",
    "AgentOS",
  ],
  openGraph: {
    title: "NeuraSmith — AgentOS | Built on Software, Not Hope",
    description:
      "Deterministic AI customer support. Auditable logic, multilingual, human handoff built in. Not a black box.",
    type: "website",
    url: "https://neurasmith.com",
    siteName: "NeuraSmith",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuraSmith — AgentOS",
    description:
      "AI handles language. Software handles logic. Every support decision is traceable and reliable.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-white text-gray-900`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}