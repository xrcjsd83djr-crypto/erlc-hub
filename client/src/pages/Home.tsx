import { useState } from "react";
import { Link } from "wouter";
import { Car, Zap, BarChart3, Menu, BookOpen, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Design Philosophy: Modern Gaming Hub
 * - Clean, bold typography with high contrast
 * - Dark background with accent colors (blue/cyan)
 * - Card-based layout with hover effects
 * - Emphasis on functionality and quick navigation
 */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition">
              <Zap className="w-6 h-6" />
              <span>ERLC Hub</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/vehicles">
              <a className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition font-medium">
                <Car className="w-4 h-4" />
                Vehicles
              </a>
            </Link>
            <Link href="/weapons">
              <a className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition font-medium">
                <Zap className="w-4 h-4" />
                Weapons
              </a>
            </Link>
            <Link href="/comparison">
              <a className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition font-medium">
                <BarChart3 className="w-4 h-4" />
                Compare
              </a>
            </Link>
            <Link href="/builds">
              <a className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition font-medium">
                <Car className="w-4 h-4" />
                Builds
              </a>
            </Link>
            <Link href="/guides">
              <a className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition font-medium">
                <BookOpen className="w-4 h-4" />
                Guides
              </a>
            </Link>
            <Link href="/calculator">
              <a className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition font-medium">
                <Calculator className="w-4 h-4" />
                Calculator
              </a>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300 hover:text-cyan-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-700/50 bg-slate-800 p-4 space-y-3">
            <Link href="/vehicles">
              <a className="block text-slate-300 hover:text-cyan-400 transition font-medium">
                Vehicles
              </a>
            </Link>
            <Link href="/weapons">
              <a className="block text-slate-300 hover:text-cyan-400 transition font-medium">
                Weapons
              </a>
            </Link>
            <Link href="/comparison">
              <a className="block text-slate-300 hover:text-cyan-400 transition font-medium">
                Compare
              </a>
            </Link>
            <Link href="/builds">
              <a className="block text-slate-300 hover:text-cyan-400 transition font-medium">
                Builds
              </a>
            </Link>
            <Link href="/guides">
              <a className="block text-slate-300 hover:text-cyan-400 transition font-medium">
                Guides
              </a>
            </Link>
            <Link href="/calculator">
              <a className="block text-slate-300 hover:text-cyan-400 transition font-medium">
                Calculator
              </a>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="container max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            ERLC <span className="text-cyan-400">Ultimate Hub</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            Your complete database for vehicles, weapons, builds, and performance analysis in Emergency Response: Liberty County
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Vehicles Card */}
          <Link href="/vehicles">
            <a className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 p-8 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <Car className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h2 className="text-2xl font-bold text-white mb-2">Vehicles</h2>
                <p className="text-slate-400 mb-4">
                  Browse 68+ civilian vehicles with detailed stats including top speed, acceleration, price, and fuel type.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  Explore Vehicles
                </Button>
              </div>
            </a>
          </Link>

          {/* Weapons Card */}
          <Link href="/weapons">
            <a className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 p-8 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <Zap className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h2 className="text-2xl font-bold text-white mb-2">Weapons</h2>
                <p className="text-slate-400 mb-4">
                  Compare 33+ firearms with damage, fire rate, magazine capacity, and cost information.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  Browse Weapons
                </Button>
              </div>
            </a>
          </Link>

          {/* Comparison Card */}
          <Link href="/comparison">
            <a className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 p-8 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <BarChart3 className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h2 className="text-2xl font-bold text-white mb-2">Compare</h2>
                <p className="text-slate-400 mb-4">
                  Side-by-side comparison tool to find the best vehicle or weapon for your playstyle.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  Start Comparing
                </Button>
              </div>
            </a>
          </Link>

          {/* Builds Card */}
          <Link href="/builds">
            <a className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 p-8 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <Car className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h2 className="text-2xl font-bold text-white mb-2">My Builds</h2>
                <p className="text-slate-400 mb-4">
                  Create and save your favorite vehicle + weapon loadouts for quick access.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  Create Builds
                </Button>
              </div>
            </a>
          </Link>

          {/* Guides Card */}
          <Link href="/guides">
            <a className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 p-8 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <BookOpen className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h2 className="text-2xl font-bold text-white mb-2">Guides</h2>
                <p className="text-slate-400 mb-4">
                  Expert recommendations for fastest vehicles, best budget builds, and top weapons.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  View Guides
                </Button>
              </div>
            </a>
          </Link>

          {/* Calculator Card */}
          <Link href="/calculator">
            <a className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 p-8 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <Calculator className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h2 className="text-2xl font-bold text-white mb-2">Calculator</h2>
                <p className="text-slate-400 mb-4">
                  Calculate job profitability, ROI, and break-even time for your loadouts.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  Calculate ROI
                </Button>
              </div>
            </a>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-5 gap-8 text-center py-12 border-t border-slate-700">
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">68+</div>
            <p className="text-slate-400">Vehicles</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">33+</div>
            <p className="text-slate-400">Weapons</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">6</div>
            <p className="text-slate-400">Tools</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">∞</div>
            <p className="text-slate-400">Builds</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
            <p className="text-slate-400">Accurate</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-8 mt-16">
        <div className="container max-w-7xl mx-auto px-4 text-center text-slate-500">
          <p>ERLC Hub • Data sourced from the Emergency Response: Liberty County Wiki</p>
          <p className="text-sm mt-2">Not affiliated with ERLC or Roblox</p>
        </div>
      </footer>
    </div>
  );
}
