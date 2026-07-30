import type { Metadata } from "next";
import "./globals.css";

export const dynamic = "force-static";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://signal-atlas-research.raghavpsharma.chatgpt.site").replace(/\/$/, "");
const description = "A disciplined workspace for stock research, model portfolios, performance tracking, and visible risk.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Signal Atlas — Stock Research & Paper Portfolios",
  description,
  icons: { icon: `${siteUrl}/favicon.svg`, shortcut: `${siteUrl}/favicon.svg` },
  openGraph: {
    title: "Signal Atlas",
    description,
    type: "website",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: "Signal Atlas — Research. Test. Allocate." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signal Atlas",
    description,
    images: [`${siteUrl}/og.png`],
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
