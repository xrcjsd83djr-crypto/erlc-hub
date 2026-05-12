import { useState } from "react";
import { Link } from "wouter";
import { Car, Zap, BarChart3, Menu, BookOpen, Calculator, Trophy, Users, Compass, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/vehicles", label: "Vehicles", icon: Car },
    { href: "/weapons", label: "Weapons", icon: Zap },
    { href: "/comparison", label: "Compare", icon: BarChart3 },
    { href: "/builds", label: "Builds", icon: Car },
    { href: "/guides", label: "Guides", icon: BookOpen },
    { href: "/calculator", label: "Calculator", icon: Calculator },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/community", label: "Community", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 text-2xl font-bold smooth-transition hover:opacity-80">
              <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663640643829/gXSoMkS9WcaFKaQCCF7KaX/erlc-logo-FFB4noDLtG6XupY89KLpxG.webp" alt="NEXUS" className="w-8 h-8" />
              <span className="text-black">NEXUS</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 6).map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}>
                <a className="flex items-center gap-2 text-sm font-medium text-black/70 hover:text-[#d4af37] smooth-transition">
                  <Icon className="w-4 h-4" />
                  {label}
                </a>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex gap-4">
            <button className="luxury-button-gold">Join Discord</button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-black smooth-transition hover:text-[#d4af37]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-black/10 bg-white p-4 space-y-3">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                <a className="block text-black/70 hover:text-[#d4af37] font-medium smooth-transition py-2">
                  {label}
                </a>
              </Link>
            ))}
            <button className="luxury-button-gold w-full mt-4">Join Discord</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="container max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 bg-black/5 border border-[#d4af37] rounded-full mb-6">
              <span className="text-sm font-semibold text-[#d4af37]">ERLC INTELLIGENCE PLATFORM</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Master <span className="text-[#d4af37]">Liberty County</span>
            </h1>
            <p className="text-xl text-black/60 mb-8 leading-relaxed">
              The ultimate intelligence hub for Emergency Response: Liberty County. Compare vehicles, weapons, build loadouts, track leaderboards, and connect with the community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="luxury-button-gold">Explore Now</button>
              <button className="luxury-button-dark">Learn More</button>
            </div>
          </div>
          <div className="hidden md:block">
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663640643829/gXSoMkS9WcaFKaQCCF7KaX/erlc-logo-FFB4noDLtG6XupY89KLpxG.webp" alt="NEXUS" className="w-full max-w-md mx-auto" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-black text-white py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8 text-center">
            {[
              { number: "68+", label: "Vehicles" },
              { number: "33+", label: "Weapons" },
              { number: "1000+", label: "Players" },
              { number: "50+", label: "Servers" },
              { number: "24/7", label: "Updated" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-[#d4af37] mb-2">{stat.number}</div>
                <p className="text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-16 text-center">Premium Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Car, title: "Vehicle Database", desc: "68+ vehicles with detailed stats" },
            { icon: Zap, title: "Weapon Comparison", desc: "33+ firearms analyzed" },
            { icon: Calculator, title: "ROI Calculator", desc: "Profit analysis tools" },
            { icon: Trophy, title: "Leaderboards", desc: "Community rankings" },
            { icon: Users, title: "Community Hub", desc: "Connect with players" },
            { icon: BookOpen, title: "Expert Guides", desc: "Curated recommendations" },
            { icon: Compass, title: "Build Creator", desc: "Save custom loadouts" },
            { icon: BarChart3, title: "Analytics", desc: "Performance insights" },
          ].map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="luxury-card group">
              <Icon className="w-8 h-8 text-[#d4af37] mb-4 group-hover:scale-110 smooth-transition" />
              <h3 className="font-bold mb-2">{title}</h3>
              <p className="text-black/60 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-20">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Dominate?</h2>
          <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
            Join thousands of ERLC players using NEXUS to optimize their gameplay and climb the ranks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="luxury-button-gold">Start Exploring</button>
            <button className="luxury-button-dark">Join Our Discord</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-black/10 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663640643829/gXSoMkS9WcaFKaQCCF7KaX/erlc-logo-FFB4noDLtG6XupY89KLpxG.webp" alt="NEXUS" className="w-6 h-6" />
                <span className="font-bold">NEXUS</span>
              </div>
              <p className="text-black/60 text-sm">The ultimate ERLC intelligence platform.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-black/60">
                <li><a href="/vehicles" className="hover:text-[#d4af37] smooth-transition">Vehicles</a></li>
                <li><a href="/weapons" className="hover:text-[#d4af37] smooth-transition">Weapons</a></li>
                <li><a href="/guides" className="hover:text-[#d4af37] smooth-transition">Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-black/60">
                <li><a href="/leaderboard" className="hover:text-[#d4af37] smooth-transition">Leaderboard</a></li>
                <li><a href="/community" className="hover:text-[#d4af37] smooth-transition">Community</a></li>
                <li><a href="#" className="hover:text-[#d4af37] smooth-transition">Discord</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-black/60">
                <li><a href="#" className="hover:text-[#d4af37] smooth-transition">Privacy</a></li>
                <li><a href="#" className="hover:text-[#d4af37] smooth-transition">Terms</a></li>
                <li><a href="#" className="hover:text-[#d4af37] smooth-transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-black/10 pt-8 text-center text-black/60 text-sm">
            <p>NEXUS © 2026. Not affiliated with ERLC or Roblox Corporation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
