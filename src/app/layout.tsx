import type { Metadata } from "next";
import { NTR } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { site } from "@/data/site";

const ntr = NTR({
  variable: "--font-ntr",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adebisi-portfolio.vercel.app"),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    "Daniel Adebisi",
    "Full-stack Developer",
    "Director of Operations",
    "Web Developer Nigeria",
    "SupreCart",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} - ${site.role}`,
    description: site.tagline,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} - ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - ${site.role}`,
    description: site.tagline,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={ntr.variable}>
      <body className="min-h-dvh bg-navy text-slate antialiased">
        <Nav />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
