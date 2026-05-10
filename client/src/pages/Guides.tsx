import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ChevronLeft, TrendingUp, DollarSign, Zap, Target } from "lucide-react";
import database from "@/data/database.json";

interface Guide {
  title: string;
  description: string;
  icon: React.ReactNode;
  items: Array<{
    name: string;
    reason: string;
    stats: string;
  }>;
}

export default function Guides() {
  const vehicles = database.vehicles;
  const weapons = database.weapons;

  // Calculate guides dynamically
  const guides: Guide[] = [
    {
      title: "Fastest Civilian Vehicles",
      description: "Top speed demons for high-speed pursuits and escapes",
      icon: <TrendingUp className="w-6 h-6" />,
      items: vehicles
        .sort((a, b) => b.topSpeed - a.topSpeed)
        .slice(0, 3)
        .map((v) => ({
          name: v.name,
          reason: `${v.topSpeed} MPH top speed`,
          stats: `0-60: ${v.acceleration}s | $${v.price.toLocaleString()}`,
        })),
    },
    {
      title: "Best Budget Vehicles (Under $50k)",
      description: "Great performance without breaking the bank",
      icon: <DollarSign className="w-6 h-6" />,
      items: vehicles
        .filter((v) => v.price > 0 && v.price <= 50000)
        .sort((a, b) => b.topSpeed - a.topSpeed)
        .slice(0, 3)
        .map((v) => ({
          name: v.name,
          reason: `${v.topSpeed} MPH for $${v.price.toLocaleString()}`,
          stats: `0-60: ${v.acceleration}s | ${v.type} ${v.class}`,
        })),
    },
    {
      title: "Best Free Vehicles",
      description: "No cost, instant access, solid performance",
      icon: <Zap className="w-6 h-6" />,
      items: vehicles
        .filter((v) => v.price === 0)
        .sort((a, b) => b.topSpeed - a.topSpeed)
        .slice(0, 3)
        .map((v) => ({
          name: v.name,
          reason: `FREE | ${v.topSpeed} MPH`,
          stats: `0-60: ${v.acceleration}s | ${v.type}`,
        })),
    },
    {
      title: "Highest Damage Weapons",
      description: "Maximum stopping power for combat situations",
      icon: <Target className="w-6 h-6" />,
      items: weapons
        .filter((w) => w.damage > 0)
        .sort((a, b) => b.damage - a.damage)
        .slice(0, 3)
        .map((w) => ({
          name: w.name,
          reason: `${w.damage} damage per shot`,
          stats: `${w.fireRate} RPM | Mag: ${w.magSize} | $${w.price.toLocaleString()}`,
        })),
    },
    {
      title: "Best Weapons for Beginners",
      description: "Affordable, easy to use, effective",
      icon: <Zap className="w-6 h-6" />,
      items: weapons
        .filter((w) => w.price > 0 && w.price <= 2000)
        .sort((a, b) => b.damage - a.damage)
        .slice(0, 3)
        .map((w) => ({
          name: w.name,
          reason: `$${w.price.toLocaleString()} | ${w.damage} damage`,
          stats: `${w.fireRate} RPM | Mag: ${w.magSize}`,
        })),
    },
    {
      title: "Highest Fire Rate Weapons",
      description: "Rapid-fire weapons for sustained combat",
      icon: <TrendingUp className="w-6 h-6" />,
      items: weapons
        .filter((w) => w.fireRate > 0)
        .sort((a, b) => b.fireRate - a.fireRate)
        .slice(0, 3)
        .map((w) => ({
          name: w.name,
          reason: `${w.fireRate} RPM`,
          stats: `${w.damage} damage | Mag: ${w.magSize} | $${w.price.toLocaleString()}`,
        })),
    },
  ];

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
          <h1 className="text-4xl font-bold text-white">Guides & Recommendations</h1>
          <p className="text-slate-400 mt-2">Curated tips to help you find the best gear</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {guides.map((guide, idx) => (
            <Card
              key={idx}
              className="bg-slate-800/50 border-slate-700 hover:border-cyan-400/50 p-6 transition overflow-hidden group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="text-cyan-400 group-hover:scale-110 transition-transform">
                  {guide.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">{guide.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                {guide.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="bg-slate-700/30 p-4 rounded border border-slate-700/50">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-sm text-cyan-400 mt-1">{item.reason}</p>
                    <p className="text-xs text-slate-400 mt-2">{item.stats}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
