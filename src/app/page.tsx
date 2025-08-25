"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-600" />
            <span className="text-lg font-bold text-slate-900 dark:text-white">PricePulse</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#how" className="hover:text-slate-900 dark:hover:text-white">How it works</a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            We Compare Prices Across Stores
          </h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-lg">
            Track real price changes with clear timelines. Enter to view store-wise comparisons and find the best deal fast.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/compare"
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 text-base font-semibold shadow"
            >
              Enter
            </Link>
            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-6 py-3 text-base font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Learn more
            </a>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-xl aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=1200&auto=format&fit=crop"
              alt="Shopping and savings illustration"
              fill
              className="object-cover rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900"
              priority
            />
          </div>
        </div>
      </main>

      {/* Footer placeholder sections */}
      <section id="features" className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">Store Tabs</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Switch between Amazon, JB Hi-Fi, Officeworks, and eBay.</p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">Change Timeline</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">See exactly when price changes happened.</p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">Best Price Highlight</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">We surface the best current price across stores.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
