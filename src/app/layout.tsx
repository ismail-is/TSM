import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Saira } from "next/font/google";
import Script from "next/script";
import { BUSINESS } from "@/data/business";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { FloatingActionDock } from "@/components/FloatingActionDock";
import { PageTransition } from "@/components/motion/PageTransition";
import "./globals.css";

const saira = Saira({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-saira",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const rawGaId = process.env.NEXT_PUBLIC_GA_ID;
const gaId = rawGaId && /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default:
      "Taxi Service in Mangalore | Airport & Outstation Cabs | TSM Travels",
    template: "%s | TSM Travels",
  },
  description:
    "Book a cab in Mangalore with TSM Travels. Airport pickup, outstation trips, Innova, Tempo Traveller and bus hire. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BUSINESS.domain,
    siteName: BUSINESS.fullName,
    title:
      "Taxi Service in Mangalore | Airport & Outstation Cabs | TSM Travels",
    description:
      "Book a cab in Mangalore with TSM Travels. Airport pickup, outstation trips, Innova, Tempo Traveller and bus hire. Call or WhatsApp +91 8861505754.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Taxi Service in Mangalore | Airport & Outstation Cabs | TSM Travels",
    description:
      "24/7 taxi service in Mangalore. Airport pickup (IXE), outstation trips, Innova, Tempo Traveller & bus hire. Call or WhatsApp +91 8861505754.",
  },
  ...(gscVerification
    ? {
      verification: {
        google: gscVerification,
      },
    }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#010B2F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${saira.variable} ${ibmPlexSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-red-cta focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <Header />
          <main id="main-content" className="flex flex-1 flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingActionDock />
          <MobileActionBar />
        </MotionProvider>
      </body>
    </html>
  );
}
