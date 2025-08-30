import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const syne = Syne({
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Varnixz — Automation",
  description:
    "Automation Engineer and developer, currently at Varnixz. Focused on automating tools, working remotely from Dehradun, India.",
  generator: "Next.js",
  applicationName: "Varnixz",
  keywords: [
    "workflow automation",
    "data integration",
    "no-code / low-code",
    "API connector",
    "task scheduling",
    "custom workflows",
    "business process automation",
    "visual workflow",
    "system integration",
    "AI automation",
    "database automation",
    "cloud automation",
    "data transformation",
    "error handling",
    "data filtering",
    "webhook automation",
    "AI agent",
    "natural language processing (NLP)",
    "machine learning",
    "conversational AI",
    "chatbot development",
    "dialog management",
    "intent recognition",
    "response generation",
    "Python libraries (NLTK, spaCy)",
    "rule-based chatbot",
    "AI-powered chatbot",
    "chatbot deployment",
    "sentiment analysis",
    "neural networks",
    "generative models",
    "contextual understanding",
    "Retrieval-Augmented Generation (RAG)",
    "chatbot framework"
  ],
  colorScheme: "dark",
  openGraph: {
    title: "Varnixz — Automation",
    description:
      "Automation Engineer and developer, currently at Varnixz. Focused on automating tools, working remotely from Dehradun, India.",
    url: "https://www.varnixz.tech/",
    siteName: "www.varnixz.tech",
    images: [
      {
        url: "https://github.com/varnixz/Images/blob/main/generated-image%20(11).png?raw=true",
        width: 1200,
        height: 630,
        alt: "Varnixz — Automation",
      },
    ],
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Varnixz — Automation",
    description:
      "Automation Engineer and developer, currently at Varnixz. Focused on automating tools, working remotely from Dehradun, India.",
    creator: "Karan Khanka",
    creatorId: "1243720975521449792",
    images: [
      "https://github.com/varnixz/Images/blob/main/generated-image%20(11).png?raw=true",
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${syne.className} scroll-smooth scrollbar-thin scrollbar-track-[#0E1016] scrollbar-thumb-[#212531]`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
