import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { FaviconHandler } from "@/components/FaviconHandler";
import { DocumentLang } from "@/components/DocumentLang";
import { SideRail } from "@/components/layout/SideRail";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
} from "@/lib/seo";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Segno",
  },
  description: SITE_DESCRIPTION,
  keywords: [...SITE_KEYWORDS],
  authors: [{ name: "Relatronica", url: "https://relatronica.com" }],
  creator: "Relatronica",
  publisher: "Relatronica",
  category: "transparency",
  icons: {
    icon: "/segno_logo.png",
    apple: "/segno_logo.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "it_IT",
    alternateLocale: "en_US",
    siteName: SITE_NAME,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: SITE_URL,
                description: SITE_DESCRIPTION,
                inLanguage: ["it", "en"],
                publisher: { "@id": `${SITE_URL}/#publisher` },
              },
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#publisher`,
                name: "Relatronica",
                url: "https://relatronica.com",
                logo: {
                  "@type": "ImageObject",
                  url: `${SITE_URL}/segno_logo.png`,
                },
              },
            ],
          }}
        />
      </head>
      <body className={`${roboto.variable} ${robotoMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <FaviconHandler />
          <DocumentLang />
          <div className="flex min-h-dvh flex-col">
            <div className="flex min-h-0 flex-1">
              {/* The rail is pinned to the viewport on desktop, so it takes no
                  flow space. `main` reserves its footprint (rail margin + width
                  + gap) to keep the content out from under the floating panel,
                  and clips any horizontal spill from the page backgrounds that
                  now bleed all the way to the screen edge, behind the rail. */}
              <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-clip lg:pr-[21.5rem]">
                {children}
              </main>
              <SideRail />
            </div>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
