"use client";

import { useState } from "react";

export default function PositionCalculatorPage() {
  const [portfolio, setPortfolio] = useState("");
  const [riskPercent, setRiskPercent] = useState("");
  const [entryPrice, setEntryPrice] = useState("");
  const [stopPrice, setStopPrice] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [result, setResult] = useState<{
    stopPercent: number;
    riskAmount: number;
    stopDistance: number;
    exactShares: number;
    exactPositionValue: number;
    tradableShares: number;
    tradablePositionValue: number;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const portfolioNum = parseFloat(portfolio);
    const riskPercentNum = parseFloat(riskPercent);
    const entryNum = parseFloat(entryPrice);
    const stopNum = parseFloat(stopPrice);

    if (
      isNaN(portfolioNum) ||
      isNaN(riskPercentNum) ||
      isNaN(entryNum) ||
      isNaN(stopNum)
    ) {
      setError("Please fill all fields with valid numbers.");
      return;
    }

    if (entryNum <= stopNum) {
      setError("Stop-loss price must be lower than entry price.");
      return;
    }

    // 1) Money risked per trade
    const riskAmount = (portfolioNum * riskPercentNum) / 100;

    // 2) Stop distance
    const stopDistance = entryNum - stopNum;

    if (stopDistance <= 0) {
      setError("Stop distance must be greater than 0.");
      return;
    }

    // 3) Position size (exact)
    const exactShares = riskAmount / stopDistance;

    // 4) Theoretical position cost
    const exactPositionValue = exactShares * entryNum;

    // 5) Real-world tradable (rounded down)
    const tradableShares = Math.floor(exactShares);
    const tradablePositionValue = tradableShares * entryNum;

    // 6) Stop-loss %
    const stopPercent = (stopDistance / entryNum) * 100;

    setResult({
      stopPercent,
      riskAmount,
      stopDistance,
      exactShares,
      exactPositionValue,
      tradableShares,
      tradablePositionValue,
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex items-start pt-12 lg:pt-0 lg:items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-2xl bg-slate-900/70 border border-slate-800 shadow-xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-semibold mb-1">
          Position Size Calculator
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          Calculate the optimal position size based on your portfolio value, risk tolerance, entry price, and stop-loss level. This helps you manage risk and determine how many shares to trade.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Portfolio */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Portfolio Value
            </label>
            <input
              type="number"
              step="0.01"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              placeholder="e.g., 10000 EGP"
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
            />
          </div>

          {/* Risk % */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Risk Per Trade (%)
            </label>
            <input
              type="number"
              step="0.01"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              placeholder="e.g., 2% of portfolio"
              value={riskPercent}
              onChange={(e) => setRiskPercent(e.target.value)}
            />
          </div>

          {/* Entry price */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Entry Price
            </label>
            <input
              type="number"
              step="0.0001"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              placeholder="e.g., 50.25 per share"
              value={entryPrice}
              onChange={(e) => setEntryPrice(e.target.value)}
            />
          </div>

          {/* Stop price */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Stop-loss Price
            </label>
            <input
              type="number"
              step="0.0001"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              placeholder="e.g., 48.00"
              value={stopPrice}
              onChange={(e) => setStopPrice(e.target.value)}
            />
          </div>

          {error && (
            <div className="text-xs text-red-400 bg-red-950/40 border border-red-900 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-sky-500 hover:bg-sky-400 active:bg-sky-600 text-slate-950 font-semibold py-2.5 text-sm transition"
          >
            Calculate
          </button>
        </form>

        {result && (
          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3 text-sm">

            {/* Stop-loss % */}
            <div className="flex justify-between">
              <span className="text-slate-400">Stop-loss %</span>
              <span className="font-medium">
                {result.stopPercent.toFixed(2)}%
              </span>
            </div>

            {/* Risk amount */}
            <div className="flex justify-between">
              <span className="text-slate-400">Risk Amount</span>
              <span className="font-medium">{result.riskAmount.toFixed(2)} EGP</span>
            </div>

            {/* Stop distance */}
            <div className="flex justify-between">
              <span className="text-slate-400">Stop Distance</span>
              <span className="font-medium">
                {result.stopDistance.toFixed(4)} EGP/share
              </span>
            </div>

            {/* EXACT shares */}
            <div className="flex justify-between">
              <span className="text-slate-400">Exact Position Size</span>
              <span className="font-medium">
                {result.exactShares.toFixed(4)} shares
              </span>
            </div>

            {/* EXACT position value */}
            <div className="flex justify-between">
              <span className="text-slate-400">Exact Position Value</span>
              <span className="font-medium">
                {result.exactPositionValue.toFixed(2)} EGP
              </span>
            </div>

            {/* TRADABLE shares */}
            <div className="flex justify-between">
              <span className="text-slate-400">Tradable Shares</span>
              <span className="font-medium">{result.tradableShares} shares</span>
            </div>

            {/* TRADABLE position value */}
            <div className="flex justify-between">
              <span className="text-slate-400">Tradable Position Value</span>
              <span className="font-medium">
                {result.tradablePositionValue.toFixed(2)} EGP
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
