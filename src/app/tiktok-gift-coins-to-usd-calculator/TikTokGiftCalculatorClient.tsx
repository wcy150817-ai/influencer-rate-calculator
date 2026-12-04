"use client";

import React, { useState, useMemo } from "react";
import {
  Coins,
  Gem,
  Gift,
  Calculator,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Plus,
  Minus,
  ArrowRightLeft,
  Info,
} from "lucide-react";

type CurrencyCode = "USD" | "GBP" | "EUR" | "CAD" | "AUD" | "MYR";

const CURRENCIES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: "$", rate: 1.0, label: "USD ($)" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP (£)" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
  CAD: { symbol: "C$", rate: 1.38, label: "CAD (C$)" },
  AUD: { symbol: "A$", rate: 1.54, label: "AUD (A$)" },
  MYR: { symbol: "RM", rate: 4.45, label: "MYR (RM)" },
};

// Standard US TikTok Coin benchmarks (Web ~1.057c/coin, iOS/Android App ~1.40c/coin, Creator payout = $0.005/coin)
const WEB_USD_PER_COIN = 0.01057;
const APP_USD_PER_COIN = 0.0140;
const CREATOR_USD_PER_COIN = 0.005;

interface GiftSpec {
  id: string;
  name: string;
  emoji: string;
  coins: number;
  tier: "Starter" | "Mid" | "Luxury";
}

const POPULAR_GIFTS: GiftSpec[] = [
  { id: "rose", name: "Rose", emoji: "🌹", coins: 1, tier: "Starter" },
  { id: "finger-heart", name: "Finger Heart", emoji: "🫰", coins: 5, tier: "Starter" },
  { id: "doughnut", name: "Doughnut", emoji: "🍩", coins: 30, tier: "Starter" },
  { id: "hat-mustache", name: "Hat & Mustache", emoji: "🎩", coins: 99, tier: "Starter" },
  { id: "sunglasses", name: "Sunglasses", emoji: "🕶️", coins: 199, tier: "Starter" },
  { id: "corgi", name: "Corgi", emoji: "🐶", coins: 299, tier: "Mid" },
  { id: "money-gun", name: "Money Gun", emoji: "💸", coins: 500, tier: "Mid" },
  { id: "galaxy", name: "Galaxy", emoji: "🌌", coins: 1000, tier: "Mid" },
  { id: "fireworks", name: "Fireworks", emoji: "🎆", coins: 1088, tier: "Mid" },
  { id: "whale", name: "Whale Diving", emoji: "🐋", coins: 2150, tier: "Mid" },
  { id: "sports-car", name: "Sports Car", emoji: "🏎️", coins: 7000, tier: "Luxury" },
  { id: "interstellar", name: "Interstellar", emoji: "🪐", coins: 10000, tier: "Luxury" },
  { id: "lion", name: "Lion", emoji: "🦁", coins: 29999, tier: "Luxury" },
  { id: "universe", name: "TikTok Universe", emoji: "🚀", coins: 44999, tier: "Luxury" },
];

const QUICK_COIN_PRESETS = [100, 500, 1000, 5000, 10000, 29999, 44999, 100000];

export default function TikTokGiftCalculatorClient() {
  const [mode, setMode] = useState<"coins" | "basket" | "reverse">("coins");
  const [coinCount, setCoinCount] = useState<number>(1000);
  const [targetCreatorUsd, setTargetCreatorUsd] = useState<number>(250);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [taxRatePct, setTaxRatePct] = useState<number>(25);
  const [showTaxReserve, setShowTaxReserve] = useState<boolean>(true);
  const [basket, setBasket] = useState<Record<string, number>>({
    rose: 20,
    galaxy: 1,
  });
  const [copied, setCopied] = useState<boolean>(false);

  const cur = CURRENCIES[currency];

  const basketCoins = useMemo(() => {
    return POPULAR_GIFTS.reduce((sum, g) => sum + g.coins * (basket[g.id] || 0), 0);
  }, [basket]);

  const effectiveCoins = useMemo(() => {
    if (mode === "basket") return basketCoins;
    if (mode === "reverse") {
      return Math.max(0, Math.ceil(targetCreatorUsd / CREATOR_USD_PER_COIN));
    }
    return Math.max(0, coinCount);
  }, [mode, basketCoins, targetCreatorUsd, coinCount]);

  // Creator receives ~50% of base value: 1 coin = 0.5 diamond display unit = $0.005 USD
  const creatorPayoutUsd = effectiveCoins * CREATOR_USD_PER_COIN;
  const diamondsEstimate = effectiveCoins; // TikTok shows 1 diamond per 2 coins in some regions / $0.005 per diamond in standard payout guides; clarify both cleanly
  const webBuyerCostUsd = effectiveCoins * WEB_USD_PER_COIN;
  const appBuyerCostUsd = effectiveCoins * APP_USD_PER_COIN;
  const webSavingsUsd = Math.max(0, appBuyerCostUsd - webBuyerCostUsd);
  const tiktokCutUsd = Math.max(0, webBuyerCostUsd - creatorPayoutUsd);
  const taxReserveUsd = showTaxReserve ? creatorPayoutUsd * (taxRatePct / 100) : 0;
  const netAfterTaxUsd = Math.max(0, creatorPayoutUsd - taxReserveUsd);

  const fmtMoney = (usd: number) => {
    const val = usd * cur.rate;
    const digits = val >= 100 ? 2 : val >= 1 ? 2 : 3;
    return `${cur.symbol}${val.toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })}`;
  };

  const updateBasketQty = (id: string, delta: number) => {
    setMode("basket");
    setBasket((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleCopySummary = () => {
    const lines = [
      `TikTok Live Gift & Coins Calculation (${currency})`,
      `Total Coins: ${effectiveCoins.toLocaleString("en-US")} coins`,
      `Creator Gross Payout (~50% split): ${fmtMoney(creatorPayoutUsd)}`,
      showTaxReserve ? `After ${taxRatePct}% Tax Reserve: ${fmtMoney(netAfterTaxUsd)}` : "",
      `Viewer Cost on Web (tiktok.com/coin): ~${fmtMoney(webBuyerCostUsd)}`,
      `Viewer Cost on iOS/Android App: ~${fmtMoney(appBuyerCostUsd)} (Web saves ~${fmtMoney(webSavingsUsd)})`,
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard?.writeText(lines).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Bright Top Toolbar */}
      <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-rose-50 via-white to-sky-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-500 to-sky-500 text-white flex items-center justify-center shadow-sm">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              Interactive TikTok Gift, Coins &amp; Diamonds Converter
            </h2>
            <p className="text-xs text-slate-600">
              Live 2026 US pricing · Web vs App Store comparison · 50% Creator Payout Split
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="tiktok-currency" className="text-xs font-bold text-slate-600">
            Currency:
          </label>
          <select
            id="tiktok-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <option key={code} value={code}>
                {CURRENCIES[code].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-6">
        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              id: "coins" as const,
              icon: Calculator,
              title: "Coins to USD",
              sub: "Enter any coin amount",
            },
            {
              id: "basket" as const,
              icon: Gift,
              title: "Live Gift Basket",
              sub: "Build a stream haul (Rose → Universe)",
            },
            {
              id: "reverse" as const,
              icon: ArrowRightLeft,
              title: "Target Payout Goal",
              sub: "How many coins to earn $X?",
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                id={`mode-tab-${tab.id}`}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`p-3.5 rounded-2xl border text-left transition flex items-start gap-3 cursor-pointer ${
                  active
                    ? "bg-sky-50 border-sky-500 ring-1 ring-sky-500"
                    : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    active ? "bg-sky-600 text-white" : "bg-white border border-slate-200 text-slate-600"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-sm font-extrabold ${active ? "text-sky-900" : "text-slate-900"}`}>
                    {tab.title}
                  </div>
                  <div className="text-[11px] text-slate-600">{tab.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-5">
            {mode === "coins" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-4">
                <div>
                  <label htmlFor="coin-input" className="block text-sm font-extrabold text-slate-900 mb-1.5">
                    Enter Number of TikTok Coins
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="coin-input"
                      type="number"
                      min={0}
                      max={10000000}
                      value={coinCount}
                      onChange={(e) => setCoinCount(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-xl font-black font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <span className="text-sm font-bold text-slate-500 shrink-0">Coins</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Quick Coin Presets
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_COIN_PRESETS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCoinCount(n)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold font-mono transition cursor-pointer ${
                          coinCount === n
                            ? "bg-sky-600 text-white border-sky-600"
                            : "bg-white text-slate-700 border-slate-200 hover:border-sky-400"
                        }`}
                      >
                        {n.toLocaleString("en-US")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {mode === "basket" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">
                      Tap Gifts Received During a TikTok Live
                    </div>
                    <div className="text-xs text-slate-600">
                      Mix multiple gifts to calculate total coins &amp; real cashout
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBasket({})}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Clear
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {POPULAR_GIFTS.map((gift) => {
                    const qty = basket[gift.id] || 0;
                    return (
                      <div
                        key={gift.id}
                        className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 transition ${
                          qty > 0
                            ? "bg-white border-sky-400 shadow-xs"
                            : "bg-white border-slate-200"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xl shrink-0">{gift.emoji}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold text-slate-900 truncate">
                              {gift.name}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500">
                              {gift.coins.toLocaleString("en-US")} coins · {fmtMoney(gift.coins * CREATOR_USD_PER_COIN)}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateBasketQty(gift.id, -1)}
                            aria-label={`Remove one ${gift.name}`}
                            className="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-black font-mono text-slate-900">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBasketQty(gift.id, 1)}
                            aria-label={`Add one ${gift.name}`}
                            className="w-7 h-7 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 flex items-center justify-center text-sky-700 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {mode === "reverse" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-4">
                <div>
                  <label htmlFor="target-usd-input" className="block text-sm font-extrabold text-slate-900 mb-1.5">
                    Desired Creator Cashout (USD before tax)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-emerald-600">$</span>
                    <input
                      id="target-usd-input"
                      type="number"
                      min={1}
                      max={1000000}
                      value={targetCreatorUsd}
                      onChange={(e) => setTargetCreatorUsd(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-xl font-black font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="text-sm font-bold text-slate-500 shrink-0">USD</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[50, 100, 250, 500, 1000, 5000].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => setTargetCreatorUsd(goal)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold font-mono transition cursor-pointer ${
                        targetCreatorUsd === goal
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white text-slate-700 border-slate-200 hover:border-emerald-400"
                      }`}
                    >
                      ${goal.toLocaleString("en-US")}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 space-y-1">
                  <div className="font-extrabold">What It Takes to Hit ${targetCreatorUsd.toLocaleString("en-US")} Net:</div>
                  <div>
                    • <strong>{effectiveCoins.toLocaleString("en-US")} Coins</strong> in total Live gifts
                  </div>
                  <div>
                    • Equivalent to <strong>{(effectiveCoins / 1000).toFixed(1)} Galaxies</strong> (1,000 coins each) or{" "}
                    <strong>{(effectiveCoins / 29999).toFixed(2)} Lions</strong> (29,999 coins each)
                  </div>
                </div>
              </div>
            )}

            {/* Self-Employment Tax Reserve Toggle */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2.5 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTaxReserve}
                  onChange={(e) => setShowTaxReserve(e.target.checked)}
                  className="w-4 h-4 accent-sky-600 rounded"
                />
                <span>Estimate Creator Tax Reserve (1099-NEC Self-Employment)</span>
              </label>

              {showTaxReserve && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-600">{taxRatePct}%</span>
                  <input
                    type="range"
                    min={10}
                    max={40}
                    value={taxRatePct}
                    aria-label="Estimated tax percentage"
                    onChange={(e) => setTaxRatePct(Number(e.target.value))}
                    className="w-24 accent-sky-600 cursor-pointer"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Live Output Panel */}
          <div className="lg:col-span-5 rounded-3xl border-2 border-sky-200 bg-gradient-to-b from-sky-50/70 via-white to-emerald-50/40 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-700">
                <Sparkles className="w-3.5 h-3.5" /> Live Payout Breakdown
              </span>
              <span className="text-xs font-mono font-bold text-slate-600">
                {effectiveCoins.toLocaleString("en-US")} Coins
              </span>
            </div>

            {/* Hero Creator Payout Box */}
            <div className="rounded-2xl bg-white border border-emerald-200 p-4 space-y-1 shadow-xs">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Creator Cashout (~50% Split)
              </div>
              <div id="creator-payout-value" className="text-3xl sm:text-4xl font-black font-mono text-slate-900">
                {fmtMoney(creatorPayoutUsd)}
              </div>
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <Gem className="w-3.5 h-3.5 text-sky-500" />
                <span>
                  ≈ {diamondsEstimate.toLocaleString("en-US")} Diamonds value ($0.005 / coin payout)
                </span>
              </div>
            </div>

            {showTaxReserve && (
              <div className="rounded-xl bg-amber-50/80 border border-amber-200 px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="font-bold text-amber-900">After {taxRatePct}% Tax Reserve:</span>
                <span className="font-mono font-black text-amber-950 text-sm">
                  {fmtMoney(netAfterTaxUsd)}
                </span>
              </div>
            )}

            {/* Viewer Purchase Comparison */}
            <div className="space-y-2 pt-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                What Viewers Pay to Send These Gifts
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="text-[11px] font-bold text-emerald-700">Web Recharge (Best)</div>
                  <div className="text-lg font-black font-mono text-slate-900 mt-0.5">
                    {fmtMoney(webBuyerCostUsd)}
                  </div>
                  <div className="text-[10px] text-slate-500">tiktok.com/coin (~1.06¢/coin)</div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="text-[11px] font-bold text-rose-700">iOS / Android App</div>
                  <div className="text-lg font-black font-mono text-slate-900 mt-0.5">
                    {fmtMoney(appBuyerCostUsd)}
                  </div>
                  <div className="text-[10px] text-slate-500">Includes ~30% store fee</div>
                </div>
              </div>
              <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2 text-xs text-sky-900 flex items-center justify-between">
                <span>Web Recharge Saves Viewers:</span>
                <strong className="font-mono">{fmtMoney(webSavingsUsd)} (~25%)</strong>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs text-slate-700 flex items-center justify-between">
                <span>Est. TikTok Platform Share (on Web):</span>
                <strong className="font-mono">{fmtMoney(tiktokCutUsd)}</strong>
              </div>
            </div>

            <button
              id="btn-copy-tiktok-summary"
              type="button"
              onClick={handleCopySummary}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied Payout Breakdown!" : "Copy Payout Summary"}</span>
            </button>

            <p className="text-[11px] text-slate-500 flex items-start gap-1.5 leading-snug">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
              <span>
                TikTok adjusts regional coin bundles and Diamond redemption rates periodically. Standard US payouts average $0.005 per coin gifted (~50% of base coin value) before payment processor fees.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
