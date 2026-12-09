import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const RAW_GA_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim();
const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : "G-NK93GQGJEH";

const geistSans = {
  variable: "font-sans",
};

const geistMono = {
  variable: "font-mono",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.influencerratecalc.com"),
  title: "Influencer Rate Calculator (2026) - Free Brand Deal & Sponsorship Pricing Tool",
  description:
    "Calculate how much to charge brands for sponsored posts across TikTok, Instagram, YouTube, and X. Get instant recommended rates, CPM benchmarks, and copyable email pitch scripts.",
  keywords: [
    "influencer rate calculator",
    "sponsored post pricing",
    "how much to charge for brand deal",
    "tiktok sponsorship calculator",
    "youtube sponsor rate calculator",
    "creator rate card generator",
    "instagram sponsorship calculator",
  ],
  authors: [{ name: "InfluencerRateCalc" }],
  openGraph: {
    title: "Influencer Rate Calculator - Free Brand Deal Pricing Tool",
    description:
      "Calculate your fair sponsorship rates across YouTube, TikTok, Instagram & X in seconds.",
    url: "https://www.influencerratecalc.com",
    siteName: "InfluencerRateCalc",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Influencer Rate Calculator (2026)",
    description:
      "Know your worth. Calculate instant brand deal pricing and copy pitch scripts.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
            window.gtag('js', new Date());
            window.gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});
            if (!window.__ircAffiliateListenerBound) {
              window.__ircAffiliateListenerBound = true;
              var trackAffiliate = function(e) {
                if (e.type === 'auxclick' && e.button !== 1) return;
                var target = e.target;
                var el = target && target.nodeType === 1 ? target : (target && target.parentElement);
                var a = el && el.closest ? el.closest('a[href]') : null;
                if (!a) return;
                var u;
                try {
                  u = new URL(a.href, window.location.href);
                } catch (_) {
                  return;
                }
                if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
                var host = (u.hostname || '').toLowerCase();
                var isAffiliateHost = /(?:^|\\.)(bbux\\.me|pboost\\.me|pbee\\.me)$/.test(host);
                var rel = (a.getAttribute('rel') || '').toLowerCase();
                var isSponsoredRel = /(?:^|\\s)sponsored(?:\\s|$)/.test(rel);
                if (!isAffiliateHost && !isSponsoredRel) return;
                window.gtag('event', 'affiliate_click', {
                  link_url: u.href,
                  link_domain: host,
                  link_text: (a.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 80),
                  page_path: window.location.pathname,
                  transport_type: 'beacon'
                });
              };
              document.addEventListener('click', trackAffiliate, { passive: true });
              document.addEventListener('auxclick', trackAffiliate, { passive: true });
            }
          `}
        </Script>
      </body>
    </html>
  );
}
