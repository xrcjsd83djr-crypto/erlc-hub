import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ChevronLeft, TrendingUp } from "lucide-react";

/**
 * Design Philosophy: Modern Gaming Hub
 * - Clean, bold typography with high contrast
 * - Dark background with accent colors (blue/cyan)
 * - Card-based layout with hover effects
 * - Emphasis on functionality and quick navigation
 */

export default function Calculator() {
  const [vehicleCost, setVehicleCost] = useState(50000);
  const [weaponCost, setWeaponCost] = useState(2000);
  const [jobPayout, setJobPayout] = useState(15000);
  const [jobsPerDay, setJobsPerDay] = useState(5);

  const totalSetupCost = vehicleCost + weaponCost;
  const dailyProfit = jobPayout * jobsPerDay - totalSetupCost;
  const breakEvenDays = totalSetupCost > 0 ? Math.ceil(totalSetupCost / (jobPayout * jobsPerDay)) : 0;
  const weeklyProfit = dailyProfit * 7;
  const monthlyProfit = dailyProfit * 30;
  const roi = totalSetupCost > 0 ? ((jobPayout * jobsPerDay - totalSetupCost) / totalSetupCost) * 100 : 0;

  const formatCurrency = (value: number) => `$${Math.round(value).toLocaleString()}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur sticky top-0 z-40">
        <div className="container max-w-7xl mx-auto px-4 py-4">
          <Link href="/">
            <a className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition mb-4">
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </a>
          </Link>
          <h1 className="text-4xl font-bold text-white">Job Profit Calculator</h1>
          <p className="text-slate-400 mt-2">Calculate ROI and profitability of your loadouts</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <Card className="lg:col-span-1 bg-slate-800/50 border-slate-700 p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6">Setup Costs</h2>

            {/* Vehicle Cost */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Vehicle Cost: <span className="text-cyan-400">{formatCurrency(vehicleCost)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="200000"
                step="1000"
                value={vehicleCost}
                onChange={(e) => setVehicleCost(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <input
                type="number"
                value={vehicleCost}
                onChange={(e) => setVehicleCost(Number(e.target.value))}
                className="w-full mt-2 bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {/* Weapon Cost */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Weapon Cost: <span className="text-cyan-400">{formatCurrency(weaponCost)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={weaponCost}
                onChange={(e) => setWeaponCost(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <input
                type="number"
                value={weaponCost}
                onChange={(e) => setWeaponCost(Number(e.target.value))}
                className="w-full mt-2 bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded p-4 mb-6">
              <p className="text-sm text-slate-300">Total Setup Cost</p>
              <p className="text-2xl font-bold text-cyan-400">{formatCurrency(totalSetupCost)}</p>
            </div>

            <h2 className="text-xl font-bold text-white mb-6 pt-6 border-t border-slate-700">Job Parameters</h2>

            {/* Job Payout */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Job Payout: <span className="text-cyan-400">{formatCurrency(jobPayout)}</span>
              </label>
              <input
                type="range"
                min="1000"
                max="50000"
                step="500"
                value={jobPayout}
                onChange={(e) => setJobPayout(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <input
                type="number"
                value={jobPayout}
                onChange={(e) => setJobPayout(Number(e.target.value))}
                className="w-full mt-2 bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {/* Jobs Per Day */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Jobs Per Day: <span className="text-cyan-400">{jobsPerDay}</span>
              </label>
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={jobsPerDay}
                onChange={(e) => setJobsPerDay(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <input
                type="number"
                value={jobsPerDay}
                onChange={(e) => setJobsPerDay(Number(e.target.value))}
                className="w-full mt-2 bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </Card>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Profit */}
            <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-300 mb-2">Daily Profit</p>
                  <p className="text-4xl font-bold text-green-400">{formatCurrency(dailyProfit)}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    {jobsPerDay} jobs × {formatCurrency(jobPayout)} - {formatCurrency(totalSetupCost)} setup
                  </p>
                </div>
                <TrendingUp className="w-12 h-12 text-green-400/50" />
              </div>
            </Card>

            {/* Weekly & Monthly */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700 p-6">
                <p className="text-sm text-slate-300 mb-2">Weekly Profit</p>
                <p className="text-3xl font-bold text-cyan-400">{formatCurrency(weeklyProfit)}</p>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700 p-6">
                <p className="text-sm text-slate-300 mb-2">Monthly Profit</p>
                <p className="text-3xl font-bold text-cyan-400">{formatCurrency(monthlyProfit)}</p>
              </Card>
            </div>

            {/* Break-Even & ROI */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700 p-6">
                <p className="text-sm text-slate-300 mb-2">Break-Even</p>
                <p className="text-3xl font-bold text-yellow-400">{breakEvenDays} days</p>
                <p className="text-xs text-slate-400 mt-2">
                  {breakEvenDays === 1 ? "1 day to recover setup cost" : `${breakEvenDays} days to recover setup cost`}
                </p>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700 p-6">
                <p className="text-sm text-slate-300 mb-2">Daily ROI</p>
                <p className="text-3xl font-bold text-blue-400">{roi.toFixed(1)}%</p>
                <p className="text-xs text-slate-400 mt-2">Return on investment per day</p>
              </Card>
            </div>

            {/* Profitability Chart */}
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Cumulative Profit Over Time</h3>
              <div className="space-y-3">
                {[1, 3, 7, 14, 30].map((days) => {
                  const profit = dailyProfit * days;
                  const percentage = Math.min((profit / (totalSetupCost * 2)) * 100, 100);
                  return (
                    <div key={days}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-300">{days} day{days > 1 ? "s" : ""}</span>
                        <span className="font-semibold text-cyan-400">{formatCurrency(profit)}</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Insights */}
            <Card className="bg-slate-800/50 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Quick Insights</h3>
              <div className="space-y-2 text-sm text-slate-300">
                {dailyProfit > 0 ? (
                  <>
                    <p>✓ This loadout is profitable</p>
                    <p>✓ You'll break even in {breakEvenDays} day{breakEvenDays !== 1 ? "s" : ""}</p>
                    <p>✓ Daily profit: {formatCurrency(dailyProfit)}</p>
                  </>
                ) : (
                  <p>✗ This loadout is not profitable at current job payout</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
