import "../src/index.css";
import "../src/App.css";
import Providers from "./providers";
import Footer from "@/components/common/Footer";
import Script from "next/script";
import localFont from "next/font/local";

const rajdhani = localFont({
  src: "../public/fonts/Rajdhani-Variable.woff2",
  variable: "--font-rajdhani",
  display: "swap",
});

const chakraPetch = localFont({
  src: [
    {
      path: "../public/chakra-petch/ChakraPetch-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-SemiBoldItalic.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/chakra-petch/ChakraPetch-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-chakra-petch",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://swastixa.com"),
  title: "Swastixa | Digital Marketing & Web Development Agency",
  description:
    "Swastixa is a digital marketing and web development agency offering SEO, social media, performance marketing and video production to grow your brand.",
  applicationName: "Swastixa Digital",
  authors: [{ name: "Swastixa Digital" }],
  verification: {
    google: "u8G2NTtI02IiQp7w34E1yWd1SKg6KRAmcu0CJAc0qXs",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/swastixa_180X180.png", sizes: "180x180", type: "image/png" },
      { url: "/swastixa_32X32.png", sizes: "32x32", type: "image/png" },
      { url: "/swastixa_192X192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/swastixa_180X180.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    siteName: "Swastixa Digital",
    title: "Swastixa | Digital Marketing & Web Development Agency",
    description:
      "Swastixa Digital is a premier creative & digital marketing agency in India delivering 360° branding, web development, video production, and SEO solutions.",
    url: "https://swastixa.com",
    images: [
      {
        url: "https://swastixa.com/swastixa_180X180.png",
        width: 750,
        height: 750,
        alt: "Swastixa Digital",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Swastixa | Digital Marketing & Web Development Agency",
    description:
      "Swastixa Digital is a premier creative & digital marketing agency in India delivering 360° branding, web development, video production, and SEO solutions.",
    images: ["https://swastixa.com/swastixa_180X180.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Swastixa Digital",
  alternateName: "Swastixa Digital",
  url: "https://swastixa.com",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Swastixa Digital",
  legalName: "Swastixa Services LLP",
  url: "https://swastixa.com",
  logo: "https://swastixa.com/swastixa_180X180.png",
  image: "https://swastixa.com/swastixa_180X180.png",
  sameAs: [
    "https://www.instagram.com/swastixadigital",
    "https://www.linkedin.com/company/swastixa/",
    "https://www.facebook.com/share/1BavrtTDFV/",
    "https://youtube.com/@swastixadigital",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 2-A, Third Floor, Jai Vihar",
    addressLocality: "New Delhi",
    postalCode: "110043",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${chakraPetch.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdn.swastixa.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.swastixa.com" />
        <link rel="describedby" href="/llms.txt" />
        <link
          rel="alternate"
          type="text/markdown"
          href="/llms.txt"
          title="LLMs Text"
        />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [websiteSchema, organizationSchema],
            }),
          }}
        />
        <Providers>{children}</Providers>
        <Footer />

        {/* Google Analytics (GA4) & Google Tag Manager - Deferred on user interaction / idle to eliminate TBT & main thread blocking */}
        <script
          id="gtm-ga4-deferred"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var loaded = false;
                function loadAnalytics() {
                  if (loaded) return;
                  loaded = true;
                  ['scroll', 'mousemove', 'touchstart', 'click', 'keydown'].forEach(function(ev) {
                    window.removeEventListener(ev, loadAnalytics, { passive: true });
                  });
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  window.gtag = gtag;
                  gtag('js', new Date());
                  gtag('config', 'G-PM5LV7QM');

                  var gtm = document.createElement('script');
                  gtm.async = true;
                  gtm.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PM5LV7QM';
                  document.head.appendChild(gtm);

                  var gtagScript = document.createElement('script');
                  gtagScript.async = true;
                  gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-PM5LV7QM';
                  document.head.appendChild(gtagScript);
                }

                ['scroll', 'mousemove', 'touchstart', 'click', 'keydown'].forEach(function(ev) {
                  window.addEventListener(ev, loadAnalytics, { passive: true, once: true });
                });
                if ('requestIdleCallback' in window) {
                  requestIdleCallback(function() { setTimeout(loadAnalytics, 7000); });
                } else {
                  setTimeout(loadAnalytics, 7000);
                }
              })();
            `,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PM5LV7QM"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      </body>
    </html>
  );
}
