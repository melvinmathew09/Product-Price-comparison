"use client";
import React, { useMemo, useState } from "react";

const storePrices = [
  {
    name: "Amazon",
    url: "https://www.amazon.com.au/s?k=Bose+QuietComfort+Noise+Cancelling+Headphones+Black",
    color: "",
    cardColor: "",
    icon: "",
    priceHistory: [
      { date: "2025-05-25T09:00", price: 439 },
      { date: "2025-05-25T12:00", price: 438 },
      { date: "2025-05-25T15:00", price: 438 },
      { date: "2025-05-26T09:00", price: 436 },
      { date: "2025-05-26T12:00", price: 435 },
      { date: "2025-05-26T15:00", price: 435 },
      { date: "2025-05-27T09:00", price: 433 },
      { date: "2025-05-27T12:00", price: 432 },
      { date: "2025-05-27T15:00", price: 431 },
    ],
  },
  {
    name: "JB Hi-Fi",
    url: "https://www.jbhifi.com.au/products/bose-quietcomfort-noise-cancelling-headphones-black?store=140&gad_source=4&gad_campaignid=17413981566&gbraid=0AAAAAD23EqrDlz7N-YW-a3K4L4kiPRnJc&gclid=Cj0KCQjwh5vFBhCyARIsAHBx2wxitOCba2MAoLJQkeNOUT5uKjgQjDsQcJBz5J1QcwYulQg2wAc1I8QaAjv-EALw_wcB",
    color: "",
    cardColor: "",
    icon: "",
    priceHistory: [
      { date: "2025-05-25T09:00", price: 449 },
      { date: "2025-05-25T12:00", price: 448 },
      { date: "2025-05-25T15:00", price: 448 },
      { date: "2025-05-26T09:00", price: 446 },
      { date: "2025-05-26T12:00", price: 445 },
      { date: "2025-05-26T15:00", price: 445 },
      { date: "2025-05-27T09:00", price: 443 },
      { date: "2025-05-27T12:00", price: 442 },
      { date: "2025-05-27T15:00", price: 441 },
    ],
  },
  {
    name: "Officeworks",
    url: "https://www.officeworks.com.au/shop/officeworks/search?q=Bose%20QuietComfort%20Noise%20Cancelling%20Headphones%20Black",
    color: "",
    cardColor: "",
    icon: "",
    priceHistory: [
      { date: "2025-05-25T09:00", price: 445 },
      { date: "2025-05-25T12:00", price: 444 },
      { date: "2025-05-25T15:00", price: 444 },
      { date: "2025-05-26T09:00", price: 442 },
      { date: "2025-05-26T12:00", price: 441 },
      { date: "2025-05-26T15:00", price: 441 },
      { date: "2025-05-27T09:00", price: 439 },
      { date: "2025-05-27T12:00", price: 438 },
      { date: "2025-05-27T15:00", price: 437 },
    ],
  },
  {
    name: "eBay",
    url: "https://www.ebay.com.au/sch/i.html?_nkw=Bose+QuietComfort+Noise+Cancelling+Headphones+Black",
    color: "",
    cardColor: "",
    icon: "",
    priceHistory: [
      { date: "2025-05-25T09:00", price: 439 },
      { date: "2025-05-25T12:00", price: 438 },
      { date: "2025-05-25T15:00", price: 438 },
      { date: "2025-05-26T09:00", price: 436 },
      { date: "2025-05-26T12:00", price: 435 },
      { date: "2025-05-26T15:00", price: 435 },
      { date: "2025-05-27T09:00", price: 433 },
      { date: "2025-05-27T12:00", price: 432 },
      { date: "2025-05-27T15:00", price: 431 },
    ],
  },
];

function formatDate(dateStr: string) {
  const [date, time] = dateStr.split("T");
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year} ${time}`;
}

export default function ComparePage() {
  const [activeTab, setActiveTab] = useState(storePrices[0].name);
  const activeStore = storePrices.find((store) => store.name === activeTab)!;

  const priceChanges = useMemo(() => {
    return activeStore.priceHistory.filter((entry, idx, arr) => idx === 0 || entry.price !== arr[idx - 1].price);
  }, [activeStore]);

  const latestPrices = useMemo(() => {
    return storePrices.map((s) => ({ name: s.name, price: s.priceHistory[s.priceHistory.length - 1].price }));
  }, []);
  const bestPrice = Math.min(...latestPrices.map((p) => p.price));
  const isActiveBest = latestPrices.find((p) => p.name === activeStore.name)?.price === bestPrice;

  const currentPrice = activeStore.priceHistory[activeStore.priceHistory.length - 1].price;
  const previousPrice = activeStore.priceHistory[activeStore.priceHistory.length - 2]?.price ?? currentPrice;
  const priceDelta = currentPrice - previousPrice;
  const isUp = priceDelta > 0;
  const isDown = priceDelta < 0;

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950">
      <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">PricePulse</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Store-wise price tracking for your product</p>
          </div>
          <a href="/" className="text-sm text-slate-600 dark:text-slate-300 hover:underline">Home</a>
        </div>
      </header>

      <nav className="max-w-6xl mx-auto w-full px-6 pt-6 flex gap-2 flex-wrap">
        {storePrices.map((store) => {
          const active = activeTab === store.name;
          const storeLatest = latestPrices.find((p) => p.name === store.name)?.price;
          const isBest = storeLatest === bestPrice;
          return (
            <button
              key={store.name}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                active
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
              onClick={() => setActiveTab(store.name)}
              title={`Latest: $${storeLatest}`}
            >
              {store.name}
              {isBest && <span className="ml-2 rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-[10px] font-semibold border border-emerald-200">Best</span>}
            </button>
          );
        })}
      </nav>

      <main className="flex-1 flex items-start justify-center">
        <div className="w-full max-w-3xl rounded-xl shadow-sm p-6 sm:p-8 mt-6 mx-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Bose QuietComfort Noise Cancelling Headphones (Black)</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Price variations and change log</p>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-4 py-2 rounded-lg text-white font-semibold ${
                isDown ? "bg-emerald-600" : isUp ? "bg-rose-600" : "bg-slate-600"
              }`}>
                Current: ${currentPrice}
              </div>
              <div className={`px-3 py-2 rounded-lg text-sm font-semibold border ${
                isDown ? "text-emerald-700 bg-emerald-50 border-emerald-200" : isUp ? "text-rose-700 bg-rose-50 border-rose-200" : "text-slate-700 bg-slate-50 border-slate-200"
              }`} title="Change vs previous point">
                {isDown ? "▼" : isUp ? "▲" : "–"} {Math.abs(priceDelta)}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {latestPrices.map((p) => (
              <span key={p.name} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium border ${
                p.price === bestPrice ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
              }`}>
                {p.name}: ${p.price}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Price change timeline</h3>
            <ul className="relative pl-6">
              <span className="absolute left-2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />
              {priceChanges.map((entry, idx) => {
                const prev = priceChanges[idx - 1]?.price ?? entry.price;
                const delta = entry.price - prev;
                const up = delta > 0;
                const down = delta < 0;
                return (
                  <li key={idx} className="flex items-start gap-3 py-3">
                    <span className={`mt-1.5 h-2.5 w-2.5 rounded-full ${
                      down ? "bg-emerald-500" : up ? "bg-rose-500" : "bg-slate-400"
                    }`} />
                    <div className="flex-1 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                      <span className="font-mono font-semibold text-black dark:text-white">{formatDate(entry.date)}</span>
                      <span className={`font-semibold ${down ? "text-emerald-700" : up ? "text-rose-700" : "text-slate-800 dark:text-slate-200"}`}>${entry.price}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <a
              href={activeStore.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Open on {activeStore.name}
            </a>
            <span className="text-xs text-slate-500 dark:text-slate-400">Last updated: {formatDate(activeStore.priceHistory[activeStore.priceHistory.length - 1].date)}</span>
          </div>
        </div>
      </main>
    </div>
  );
}
