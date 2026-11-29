import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "The Learning Tree — Learn Technology. Build Real Skills.",
    template: "%s | The Learning Tree",
  },
  description:
    "Practical technology courses and learning resources for Linux, DevOps, Cloud, Kubernetes and modern engineering. Free lessons plus premium content.",
  keywords: [
    "Linux",
    "DevOps",
    "Kubernetes",
    "Cloud",
    "courses",
    "learning",
    "technology",
  ],
  openGraph: {
    title: "The Learning Tree",
    description:
      "Learn technology. Build real skills. Free lessons plus premium courses.",
    type: "website",
    siteName: "The Learning Tree",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Learning Tree",
    description:
      "Learn technology. Build real skills. Free lessons plus premium courses.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
