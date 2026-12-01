import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { SITE_URL } from "@/lib/constants";

const GA_ID = "G-06KQ5KMNHZ";

export const metadata: Metadata = {
  title: "Text to Handwriting Converter  -  Free Online Tool | HandwritingMaker",
  description:
    "Convert any text to realistic handwriting instantly. Free online text to handwriting converter with 5 font styles, notebook paper backgrounds, and PNG/PDF download. No signup required.",
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: "/favicon.webp",
  },
  verification: {
    google: "F7psUfwczyymfXOo2br90P0zEy--c59xe8Z6lW6wHBM",
  },
  openGraph: {
    title: "Text to Handwriting Converter  -  Free Online Tool | HandwritingMaker",
    description:
      "Convert any text to realistic handwriting instantly. Free online text to handwriting converter with 5 font styles, notebook paper backgrounds, and PNG/PDF download. No signup required.",
    url: SITE_URL,
    siteName: "HandwritingMaker",
    images: [
      {
        url: "/favicon.webp",
        width: 512,
        height: 512,
        alt: "HandwritingMaker",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Text to Handwriting Converter  -  Free Online Tool | HandwritingMaker",
    description:
      "Convert any text to realistic handwriting instantly. 5 font styles, multiple paper backgrounds. Free & no signup.",
    images: ["/favicon.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Load Google Fonts directly so canvas can reference them by original name */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@300;400;500;600;700;800;900&family=Caveat:wght@400;700&family=Homemade+Apple&family=Patrick+Hand&family=Dancing+Script:wght@400;700&family=Architects+Daughter&family=Great+Vibes&family=Playball&family=Sacramento&family=Pinyon+Script&family=Allura&family=Alex+Brush&family=Reenie+Beanie&family=Monsieur+La+Doulaise&display=swap"
          rel="stylesheet"
        />
        <meta name="google-adsense-account" content="ca-pub-7494653277084620" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7494653277084620"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
        {/* Google Analytics 4. Consent defaults to "denied" in the EEA, UK and
            Switzerland until the visitor accepts in Google's consent message
            (AdSense Privacy & messaging), which updates these signals. */}
        <Script id="ga-consent" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']});
gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
