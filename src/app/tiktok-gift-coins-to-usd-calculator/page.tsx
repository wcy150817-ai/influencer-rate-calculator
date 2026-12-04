import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, DollarSign, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import TikTokGiftCalculatorClient from "./TikTokGiftCalculatorClient";

const SITE = "https://www.influencerratecalc.com";
const SLUG = "/tiktok-gift-coins-to-usd-calculator";
const CANONICAL = `${SITE}${SLUG}`;

export const metadata: Metadata = {
  title: "TikTok Gift & Coins to USD Calculator (2026) — Live Payouts",
  description:
    "Convert TikTok Live gifts, coins & diamonds to USD instantly. Compare iOS vs web coin prices, calculate the 50% creator split & build a live gift haul!",
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    title: "TikTok Gift & Coins to USD Calculator (2026) — Live Payouts",
    description:
      "Convert TikTok Live gifts (Rose, Galaxy, Lion, TikTok Universe), coins, and diamonds into real creator USD payouts and compare Web vs App Store recharge costs.",
    url: CANONICAL,
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "TikTok Gift & Coins to USD Calculator",
      url: CANONICAL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "All",
      description:
        "Free browser calculator to convert TikTok Live gifts, coins, and diamonds to USD, compare web vs iOS/Android coin prices, and estimate net creator take-home after TikTok's 50% split.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How much is 1,000 TikTok coins worth in USD for a creator?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For a viewer in the United States, 1,000 TikTok coins costs roughly $10.57 when purchased on the web (tiktok.com/coin) or about $14.00 inside the iOS or Android app. When those 1,000 coins are gifted on a TikTok Live (such as one Galaxy gift), the creator typically earns around $5.00 USD after TikTok's ~50% platform revenue share.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a TikTok Universe or Lion gift pay the streamer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A TikTok Lion costs 29,999 coins (about $317 on web or $420 in-app) and pays the creator approximately $150 USD. A TikTok Universe costs 44,999 coins (about $476 on web or $630 in-app) and pays the streamer approximately $225 USD before payment transfer fees and income taxes.",
          },
        },
        {
          "@type": "Question",
          name: "Why are TikTok coins roughly 25% cheaper on a web browser than in the iPhone app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Apple's App Store and Google Play charge an in-app purchase commission (up to 30%) on digital currency bought inside mobile apps. When viewers recharge through tiktok.com/coin in a desktop or mobile browser, TikTok avoids the app store fee and passes most of that savings directly to buyers—while the creator's Diamond payout per coin stays the same.",
          },
        },
        {
          "@type": "Question",
          name: "What percentage of TikTok Live gifts does TikTok keep?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "TikTok retains approximately 50% of the base coin value when converting viewer gifts into creator Diamonds. If the viewer bought coins through the iOS or Android app store instead of the web, an additional app-store commission goes to Apple or Google, which means the creator receives roughly 35% of what the fan paid in-app.",
          },
        },
        {
          "@type": "Question",
          name: "What is the minimum withdrawal amount for TikTok Live Diamonds?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "In most regions including the United States, creators can withdraw Live gift earnings to PayPal or a linked bank account once their balance reaches $10 (with daily withdrawal caps typically up to $1,000 per day depending on verification status).",
          },
        },
      ],
    },
  ],
};

const GIFT_CHART_ROWS = [
  { gift: "🌹 Rose", coins: 1, webUsd: "$0.011", appUsd: "$0.014", creatorUsd: "$0.005" },
  { gift: "🫰 Finger Heart", coins: 5, webUsd: "$0.053", appUsd: "$0.070", creatorUsd: "$0.025" },
  { gift: "🍩 Doughnut", coins: 30, webUsd: "$0.32", appUsd: "$0.42", creatorUsd: "$0.15" },
  { gift: "🎩 Hat & Mustache", coins: 99, webUsd: "$1.05", appUsd: "$1.39", creatorUsd: "$0.50" },
  { gift: "🕶️ Sunglasses", coins: 199, webUsd: "$2.10", appUsd: "$2.79", creatorUsd: "$1.00" },
  { gift: "🐶 Corgi", coins: 299, webUsd: "$3.16", appUsd: "$4.19", creatorUsd: "$1.50" },
  { gift: "💸 Money Gun", coins: 500, webUsd: "$5.29", appUsd: "$7.00", creatorUsd: "$2.50" },
  { gift: "🌌 Galaxy", coins: 1000, webUsd: "$10.57", appUsd: "$14.00", creatorUsd: "$5.00" },
  { gift: "🎆 Fireworks", coins: 1088, webUsd: "$11.50", appUsd: "$15.23", creatorUsd: "$5.44" },
  { gift: "🐋 Whale Diving", coins: 2150, webUsd: "$22.73", appUsd: "$30.10", creatorUsd: "$10.75" },
  { gift: "🏎️ Sports Car", coins: 7000, webUsd: "$73.99", appUsd: "$98.00", creatorUsd: "$35.00" },
  { gift: "🪐 Interstellar", coins: 10000, webUsd: "$105.70", appUsd: "$140.00", creatorUsd: "$50.00" },
  { gift: "🦁 Lion", coins: 29999, webUsd: "$317.09", appUsd: "$419.99", creatorUsd: "$150.00" },
  { gift: "🚀 TikTok Universe", coins: 44999, webUsd: "$475.64", appUsd: "$629.99", creatorUsd: "$225.00" },
];

export default function TikTokGiftCoinsCalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bright Crisp Navigation Header */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-rose-500 flex items-center justify-center text-white shadow-sm">
              <DollarSign className="w-5 h-5 font-bold" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 tracking-tight">InfluencerRate</span>
              <span className="text-sky-600 font-extrabold text-lg">Calc</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-xs font-bold text-slate-600">
            <Link href="/" className="hover:text-sky-600 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> All 24 Calculators
            </Link>
            <Link href="/tiktok-shop-affiliate-vs-spark-ads-roas-calculator" className="hover:text-sky-600">
              TikTok Shop ROAS
            </Link>
            <Link href="/tiktok-vs-ig-reels-cpv" className="hover:text-sky-600">
              TikTok vs Reels CPV
            </Link>
            <Link href="/sponsored-stream-rate-calculator" className="hover:text-sky-600">
              Live Stream Rates
            </Link>
          </nav>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Free &amp; Instant
          </span>
        </div>
      </header>

      {/* Bright Sunlit Editorial Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-rose-50/60 border-b border-slate-200 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
            <Sparkles className="w-3.5 h-3.5" /> 2026 TikTok Live Monetization &amp; Gift Valuation Tool
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-4xl">
            TikTok Gift &amp; Coins to USD Calculator (Live Creator Payouts)
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Instantly convert TikTok Coins, Diamonds, and popular Live gifts—from a 1-coin Rose to a 44,999-coin TikTok Universe—into real creator take-home USD, compare Web vs. iOS/Android recharge costs, and model your stream revenue goals.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 sm:py-10 w-full space-y-10 leading-relaxed">
        {/* Interactive Calculator */}
        <TikTokGiftCalculatorClient />

        {/* Full 2026 Gift Price & Creator Cashout Table */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-black text-slate-900">
              2026 TikTok Live Gift Price &amp; Creator Payout Chart (US Dollars)
            </h2>
            <p className="text-sm text-slate-600">
              Every virtual gift on TikTok Live has a fixed Coin cost, but what a fan pays depends on whether they recharged on a web browser (~$0.01057 per coin) or through the Apple App Store / Google Play (~$0.014 per coin). Regardless of where the viewer bought coins, creators earn roughly <strong>$0.005 USD per coin gifted</strong> (~50% of base value).
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">TikTok Live Gift</th>
                  <th className="py-3 pr-4">Coin Cost</th>
                  <th className="py-3 pr-4">Viewer Cost (Web)</th>
                  <th className="py-3 pr-4">Viewer Cost (iOS/App)</th>
                  <th className="py-3 text-emerald-700">Creator Payout (~50%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GIFT_CHART_ROWS.map((row) => (
                  <tr key={row.gift} className="hover:bg-sky-50/40">
                    <td className="py-2.5 pr-4 font-bold text-slate-900">{row.gift}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-700">{row.coins.toLocaleString("en-US")}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-700">{row.webUsd}</td>
                    <td className="py-2.5 pr-4 font-mono text-rose-700">{row.appUsd}</td>
                    <td className="py-2.5 font-mono font-extrabold text-emerald-700">{row.creatorUsd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* How TikTok Coins, Diamonds & Payout Math Actually Works */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <h2 className="text-2xl font-black text-slate-900">
            How TikTok Coins, Diamonds &amp; Live Payouts Actually Work
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Many first-time streamers confuse <strong>Coins</strong> (what viewers buy with real money) with <strong>Diamonds</strong> (the internal reward unit creators redeem for cash). Understanding the two-step conversion prevents nasty surprises when you open your Live Gifts balance after a busy stream:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-slate-700">
            <div className="rounded-2xl bg-sky-50/60 border border-sky-200/80 p-5 space-y-2">
              <h3 className="font-extrabold text-slate-900">Step 1: Viewers Buy Coins</h3>
              <p>
                Fans purchase Coins in bundles (e.g., 70, 350, 700, 1,400, or custom amounts). Buying via{" "}
                <code>tiktok.com/coin</code> in a browser avoids the ~30% Apple/Google in-app fee, saving viewers roughly <strong>25% per dollar</strong> so they can send more gifts on the same budget.
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/80 p-5 space-y-2">
              <h3 className="font-extrabold text-slate-900">Step 2: Gifts Convert at ~50%</h3>
              <p>
                When a viewer sends a 1,000-coin Galaxy, TikTok credits your creator balance with Live Diamonds worth roughly <strong>$5.00 USD</strong> ($0.005 per coin). TikTok retains the remaining ~50% platform fee to cover streaming infrastructure and moderation.
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50/60 border border-amber-200/80 p-5 space-y-2">
              <h3 className="font-extrabold text-slate-900">Step 3: Cashout &amp; US Taxes</h3>
              <p>
                Creators can transfer balances starting around $10 to PayPal or a bank account (subject to regional verification and daily caps). In the US, Live gift income counts as self-employment revenue (Form 1099-NEC above $600/year), so setting aside 20%–30% for taxes protects you at filing time.
              </p>
            </div>
          </div>
        </section>

        {/* Practical Creator Monetization Strategy */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-2xl font-black text-slate-900">
            Should You Rely on TikTok Live Gifts, Brand Deals, or TikTok Shop?
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Because TikTok retains roughly half of every Live gift dollar, most full-time creators treat Live gifts as an interactive community bonus while anchoring predictable income with higher-margin monetization streams:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-slate-700">
            <li>
              <strong>Compare Live Gifts vs. Brand Sponsorships:</strong> Earning $500 net from Live gifts requires fans to send <strong>100,000 Coins</strong> (~$1,057 to $1,400 out of pocket). By contrast, a single 45-second sponsored integration or UGC ad package often pays $500+ with zero fan spend—model your sponsorship floor in our{" "}
              <Link href="/first-brand-deal-pitch-guide-small-creators" className="text-sky-700 font-bold underline">
                Small Creator First Brand Deal Pitch Guide
              </Link>{" "}
              and{" "}
              <Link href="/tiktok-vs-ig-reels-cpv" className="text-sky-700 font-bold underline">
                TikTok vs. Instagram Reels CPV Calculator
              </Link>.
            </li>
            <li>
              <strong>Stack TikTok Shop Commissions on Live Streams:</strong> Pinning physical products during a Live lets viewers buy items they actually want while you keep 10%–25% affiliate commissions. Compare commission margins using our{" "}
              <Link href="/tiktok-shop-affiliate-vs-spark-ads-roas-calculator" className="text-sky-700 font-bold underline">
                TikTok Shop Affiliate vs. Spark Ads ROAS Calculator
              </Link>.
            </li>
            <li>
              <strong>Price Dedicated Branded Live Streams Properly:</strong> When a brand asks you to host a 60-minute sponsored Live, never work for gifts alone—quote a flat hourly sponsorship fee using our{" "}
              <Link href="/sponsored-stream-rate-calculator" className="text-sky-700 font-bold underline">
                Twitch &amp; Live Stream Sponsorship Rate Calculator
              </Link>.
            </li>
          </ul>
        </section>

        {/* FAQ Section */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-2xl font-black text-slate-900">
            Frequently Asked Questions About TikTok Coins &amp; Gift Payouts
          </h2>

          <details className="border border-slate-200 rounded-2xl p-4" open>
            <summary className="font-extrabold text-slate-900 cursor-pointer">
              How much is 1,000 TikTok coins worth in USD for a creator?
            </summary>
            <p className="mt-2 text-sm text-slate-700">
              In the United States, 1,000 TikTok coins costs roughly $10.57 on web (<code>tiktok.com/coin</code>) or ~$14.00 inside the iOS/Android app. When gifted during a Live (for example, one Galaxy gift), the creator earns approximately <strong>$5.00 USD</strong> after TikTok&apos;s ~50% platform share.
            </p>
          </details>

          <details className="border border-slate-200 rounded-2xl p-4">
            <summary className="font-extrabold text-slate-900 cursor-pointer">
              How much does a TikTok Lion or TikTok Universe pay the streamer?
            </summary>
            <p className="mt-2 text-sm text-slate-700">
              A <strong>Lion (29,999 coins)</strong> pays the creator roughly <strong>$150 USD</strong>, while a <strong>TikTok Universe (44,999 coins)</strong> pays roughly <strong>$225 USD</strong> before any bank/PayPal withdrawal fees and self-employment taxes.
            </p>
          </details>

          <details className="border border-slate-200 rounded-2xl p-4">
            <summary className="font-extrabold text-slate-900 cursor-pointer">
              Why are TikTok coins cheaper on a browser than in the mobile app?
            </summary>
            <p className="mt-2 text-sm text-slate-700">
              Apple and Google charge up to a 30% in-app purchase fee on digital coins bought inside mobile apps. Recharging directly through TikTok&apos;s website bypasses that store fee, saving viewers around 25% while delivering the exact same coin count and creator payout.
            </p>
          </details>

          <details className="border border-slate-200 rounded-2xl p-4">
            <summary className="font-extrabold text-slate-900 cursor-pointer">
              What is the minimum threshold to cash out TikTok Live earnings?
            </summary>
            <p className="mt-2 text-sm text-slate-700">
              Most US creators can withdraw Live Diamonds once their balance reaches $10 via PayPal or direct bank transfer, subject to identity verification and daily transfer limits (commonly up to $1,000/day).
            </p>
          </details>

          <details className="border border-slate-200 rounded-2xl p-4">
            <summary className="font-extrabold text-slate-900 cursor-pointer">
              Do creators pay income tax on TikTok Live gifts?
            </summary>
            <p className="mt-2 text-sm text-slate-700">
              Yes. Despite being called &quot;gifts&quot; inside the app, the IRS treats TikTok Live payouts as taxable self-employment income rather than personal tax-free gifts. Keep track of payouts and eligible streaming gear deductions, and consult a qualified CPA for your filing bracket.
            </p>
          </details>
        </section>

        {/* Related Creator Tools Strip */}
        <section className="rounded-3xl bg-gradient-to-r from-sky-50 via-white to-indigo-50 border border-sky-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
              Next Step for Growing Creators
            </div>
            <h2 className="text-xl font-black text-slate-900">
              Ready to Price Your Next Sponsored Video or UGC Package?
            </h2>
            <p className="text-sm text-slate-600">
              Use our free creator sponsorship rate calculator to build an exact brand quote in 30 seconds.
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm shadow-sm transition"
          >
            Open Sponsorship Rate Calculator <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 space-y-1.5">
          <p className="text-slate-700 font-semibold">
            © 2026 InfluencerRateCalc — Bright, Independent Creator Economics &amp; Monetization Calculators.
          </p>
          <p>
            Not affiliated with TikTok or ByteDance. Coin bundle prices and Diamond conversion rates reflect standard US estimates and may vary by region or platform policy updates.
          </p>
        </div>
      </footer>
    </div>
  );
}
