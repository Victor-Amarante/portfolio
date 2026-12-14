import type { Metadata, Viewport } from "next";
import { CONTACT } from "@/data/contact";
import { asset } from "@/lib/asset";
import "./globals.css";

const title = "Victor Amarante — Senior Software Engineer, AI";
const description =
  "Victor Amarante, a senior software engineer in Recife, Brazil. Selected work in production AI, distributed systems, applied research and teaching.";
const image = new URL(asset("assets/recife.webp"), CONTACT.site).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: CONTACT.site },
  openGraph: {
    type: "profile",
    title,
    description,
    url: CONTACT.site,
    siteName: "Victor Amarante",
    locale: "en_US",
    firstName: "Victor",
    lastName: "Amarante",
    images: [
      {
        url: image,
        width: 1774,
        height: 887,
        alt: "The bridge in Recife at sunset",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf5ea",
};

// Respect an explicit choice from either version before the first paint.
const initTheme = `try {
  const night = localStorage.getItem("va-night");
  if (night === "true" || (night === null && localStorage.getItem("va-theme") === "dark"))
    document.documentElement.dataset.theme = "night";
} catch {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
