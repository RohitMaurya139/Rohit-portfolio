import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIAssistantWidget } from "@/components/ai-assistant/AIAssistantWidget";
import { GrainOverlay } from "@/components/background/GrainOverlay";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { PROFILE } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rohitmaurya.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.fullName} — Full Stack Developer | AI & Agentic AI Developer`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Personal portfolio of Rohit Maurya — Full Stack Developer building modern web applications, scalable backend systems, RAG pipelines, and Agentic AI products.",
  keywords: [
    "Rohit Maurya",
    "Full Stack Developer",
    "AI Developer",
    "Agentic AI Developer",
    "LangGraph",
    "RAG",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${PROFILE.fullName} — Portfolio`,
    title: `${PROFILE.fullName} — Full Stack Developer | AI & Agentic AI`,
    description:
      "Full Stack Developer focused on modern web applications, scalable backend systems, and intelligent AI-powered experiences.",
    images: [
      {
        url: "/images/profile/rohit.jpeg",
        width: 1200,
        height: 1200,
        alt: `${PROFILE.fullName} — Full Stack Developer & AI Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — Full Stack Developer | AI & Agentic AI`,
    description:
      "Full Stack Developer focused on modern web applications, scalable backend systems, and intelligent AI-powered experiences.",
    images: ["/images/profile/rohit.jpeg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f7f1" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  jobTitle: "Full Stack Developer | AI & Agentic AI Developer",
  url: siteUrl,
  email: `mailto:${PROFILE.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Guru Gobind Singh Indraprastha University",
  },
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border-2 focus:border-[var(--border)] focus:bg-[var(--accent-lime)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#171717]"
          >
            Skip to main content
          </a>
          <div className="relative flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text-primary)]">
            <GrainOverlay />
            <CustomCursor />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <AIAssistantWidget />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
