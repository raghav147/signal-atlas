import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = `${protocol}://${host}`;
  const description = "A disciplined workspace for stock research, model portfolios, performance tracking, and visible risk.";
  return {
    metadataBase: new URL(base),
    title: "Signal Atlas — Stock Research & Paper Portfolios",
    description,
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Signal Atlas",
      description,
      type: "website",
      url: base,
      images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: "Signal Atlas — Research. Test. Allocate." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Signal Atlas",
      description,
      images: [`${base}/og.png`],
    },
  };
}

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
