import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ChevronLeft, Search } from "lucide-react";
import database from "@/data/database.json";

/**
 * Design Philosophy: Modern Gaming Hub
 * - Clean, bold typography with high contrast
 * - Dark background with accent colors (blue/cyan)
 * - Card-based layout with hover effects
 * - Emphasis on functionality and quick navigation
 */

interface Weapon {
  id: number;
  name: string;
  price: number;
  damage: number;
  magSize: number;
  fireRate: number;
  type: string;
  team: string;
}

export default function Weapons() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"price" | "damage" | "fireRate">("price");

  const weapons: Weapon[] = database.weapons;

  // Get unique types and teams for filters
  const types = Array.from(new Set(weapons.map((w) => w.type)));
  const teams = Array.from(new Set(weapons.map((w) => w.team)));

  // Filter and sort weapons
  const filteredWeapons = useMemo(() => {
    let result = weapons.filter((w) => {
      const matchesSearch = w.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !selectedType || w.type === selectedType;
      const matchesTeam = !selectedTeam || w.team === selectedTeam;
      return matchesSearch && matchesType && matchesTeam;
    });

    // Sort
    result.sort((a, b) => {
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "damage") return b.damage - a.damage;
      if (sortBy === "fireRate") return b.fireRate - a.fireRate;
      return 0;
    });

    return result;
  }, [searchTerm, selectedType, selectedTeam, sortBy]);

  const formatPrice = (price: number) => {
    if (price === 0) return "FREE";
    return `$${price.toLocaleString()}`;
  };

  const getWeaponColor = (team: string) => {
    if (team === "Police") return "bg-blue-500/20 text-blue-300";
    return "bg-orange-500/20 text-orange-300";
  };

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
          <h1 className="text-4xl font-bold text-white">Weapon Database</h1>
          <p className="text-slate-400 mt-2">Browse and compare {filteredWeapons.length} weapons</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <Input
              type="text"
              placeholder="Search weapons by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>

          {/* Filter and Sort Controls */}
          <div className="grid md:grid-cols-4 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Weapon Type</label>
              <select
                value={selectedType || ""}
                onChange={(e) => setSelectedType(e.target.value || null)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              >
                <option value="">All Types</option>
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Team Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Team</label>
              <select
                value={selectedTeam || ""}
                onChange={(e) => setSelectedTeam(e.target.value || null)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              >
                <option value="">All Teams</option>
                {teams.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "price" | "damage" | "fireRate")}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              >
                <option value="price">Price (Low to High)</option>
                <option value="damage">Damage (High to Low)</option>
                <option value="fireRate">Fire Rate (High to Low)</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedType(null);
                  setSelectedTeam(null);
                  setSortBy("price");
                }}
                variant="outline"
                className="w-full border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Weapons Grid */}
        {filteredWeapons.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWeapons.map((weapon) => (
              <Card
                key={weapon.id}
                className="bg-slate-800/50 border-slate-700 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all group cursor-pointer overflow-hidden"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition">
                      {weapon.name}
                    </h3>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded">
                        {weapon.type}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${getWeaponColor(weapon.team)}`}>
                        {weapon.team}
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4 pb-4 border-b border-slate-700">
                    <p className="text-2xl font-bold text-cyan-400">
                      {formatPrice(weapon.price)}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Damage</span>
                      <span className="font-semibold text-white">
                        {weapon.damage === 0 ? "TBA" : weapon.damage.toFixed(1)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Mag Size</span>
                      <span className="font-semibold text-white">{weapon.magSize}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Fire Rate</span>
                      <span className="font-semibold text-white">
                        {weapon.fireRate === 0 ? "TBA" : `${weapon.fireRate} RPM`}
                      </span>
                    </div>
                  </div>

                  {/* Damage Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-slate-400">Damage Rating</span>
                      <span className="text-xs text-slate-400">
                        {weapon.damage === 0 ? "TBA" : Math.round((weapon.damage / 80) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-red-500 to-orange-500 h-full transition-all"
                        style={{
                          width: weapon.damage === 0 ? "0%" : `${Math.min((weapon.damage / 80) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Fire Rate Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-slate-400">Fire Rate</span>
                      <span className="text-xs text-slate-400">
                        {weapon.fireRate === 0 ? "TBA" : Math.round((weapon.fireRate / 1200) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-yellow-500 to-cyan-500 h-full transition-all"
                        style={{
                          width: weapon.fireRate === 0 ? "0%" : `${Math.min((weapon.fireRate / 1200) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No weapons found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
