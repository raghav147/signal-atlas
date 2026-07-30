import type { Metadata } from "next";
import "./globals.css";

export const dynamic = "force-static";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://signal-atlas-research.raghavpsharma.chatgpt.site").replace(/\/$/, "");
const description = "Daily market-leader analysis, disciplined stock research, paper portfolios, and visible risk—without chasing the tape.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Signal Atlas — Daily Market Leaders & Stock Research",
  description,
  icons: { icon: `${siteUrl}/favicon.svg`, shortcut: `${siteUrl}/favicon.svg` },
  openGraph: {
    title: "Signal Atlas",
    description,
    type: "website",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og-v2.png`, width: 1200, height: 630, alt: "Signal Atlas — Today's winners, without chasing." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signal Atlas",
    description,
    images: [`${siteUrl}/og-v2.png`],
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
