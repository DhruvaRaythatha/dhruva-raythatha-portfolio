import type { Metadata } from "next";
import "./globals.css";

const deploymentHost =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  "localhost:3000";
const deploymentUrl = deploymentHost.startsWith("http")
  ? deploymentHost
  : `${deploymentHost.includes("localhost") ? "http" : "https"}://${deploymentHost}`;

export const metadata: Metadata = {
  metadataBase: new URL(deploymentUrl),
  title: "Dhruva Raythatha — Backend Engineer",
  description:
    "Backend engineer building scalable fintech infrastructure with Python, FastAPI, realtime systems and reliable data pipelines.",
  keywords: [
    "Dhruva Raythatha",
    "Backend Engineer",
    "Python",
    "FastAPI",
    "Distributed Systems",
    "Fintech",
    "Mumbai",
  ],
  authors: [{ name: "Dhruva Raythatha" }],
  openGraph: {
    type: "website",
    title: "Dhruva Raythatha — Backend Engineer",
    description: "I build systems you don’t notice until they scale.",
    siteName: "Dhruva Raythatha · Infrastructure World",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Dhruva Raythatha Infrastructure World portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruva Raythatha — Backend Engineer",
    description: "I build systems you don’t notice until they scale.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
