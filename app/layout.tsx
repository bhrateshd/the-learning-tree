import type { Metadata, Viewport } from "next";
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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Learning Tree — Learn Technology. Build Real Skills.",
    template: "%s | The Learning Tree",
  },
  description:
    "Practical DevOps courses covering Linux, AWS, Docker, Kubernetes, Argo CD, Jenkins, GitHub Actions, Helm and Terraform, with diagrams, commands and hands-on labs.",
  keywords: [
    "Linux",
    "Docker",
    "Kubernetes",
    "AWS",
    "Terraform",
    "GitHub Actions",
    "Jenkins",
    "Helm",
    "Argo CD",
    "Git",
    "CI/CD",
    "DevOps",
    "platform engineering",
    "SRE",
    "courses",
    "learning",
  ],
  authors: [{ name: "The Learning Tree" }],
  creator: "The Learning Tree",
  openGraph: {
    title: "The Learning Tree — Practical engineering courses",
    description:
      "Learn Linux, containers, cloud and DevOps with structured paths, real commands, diagrams and hands-on labs.",
    type: "website",
    siteName: "The Learning Tree",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "The Learning Tree",
    description:
      "Learn Linux, containers, cloud and DevOps with structured paths, real commands, diagrams and hands-on labs.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans">
        {children}
      </body>
    </html>
  );
}
