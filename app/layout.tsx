import type { Metadata, Viewport } from "next"
import Link from "next/link"
import { Geist, Geist_Mono } from "next/font/google"
import { AnalyticsProvider } from "@/components/analytics"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { site } from "@/lib/site"
import "./globals.css"
import "./redesign.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

const siteUrl = site.url

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Managed IT Services & Cybersecurity in Chicago | ITSquare",
    template: "%s | ITSquare",
  },
  description:
    "ITSquare is a Chicago-based, founder-led managed IT and cybersecurity partner for small and mid-sized businesses, including sports and athletic clubs. One accountable point of contact, reliable networks, protected accounts and practical automation.",
  applicationName: "ITSquare",
  keywords: [
    "managed IT services Chicago",
    "small business IT support Chicago",
    "IT support for tennis clubs",
    "IT support for pickleball facilities",
    "managed IT for athletic clubs",
    "Microsoft 365 support Chicago",
    "small business cybersecurity Chicago",
  ],
  authors: [{ name: site.founder }],
  creator: "ITSquare",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Managed IT Services & Cybersecurity in Chicago | ITSquare",
    description:
      "One accountable IT partner for Chicago businesses — reliable networks, protected accounts, tested backups and practical automation.",
    type: "website",
    siteName: "ITSquare",
    locale: "en_US",
    url: siteUrl,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ITSquare — managed IT and cybersecurity in Chicago" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Managed IT Services & Cybersecurity in Chicago | ITSquare",
    description: "One accountable IT partner for Chicago businesses. Founder-led managed IT and cybersecurity.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#ffffff",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <nav className="mobile-call-bar" aria-label="Quick actions">
          <Link className="button button--secondary" href="/services" data-analytics="explore_services" data-analytics-source="mobile-bar">
            Services
          </Link>
          <a
            className="button button--primary"
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="book_call"
            data-analytics-source="mobile-bar"
          >
            Book a 15-minute call
          </a>
        </nav>
        <AnalyticsProvider />
      </body>
    </html>
  )
}
