import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ChevronLeft, Search, Zap } from "lucide-react";
import database from "@/data/database.json";

/**
 * Design Philosophy: Modern Gaming Hub
 * - Clean, bold typography with high contrast
 * - Dark background with accent colors (blue/cyan)
 * - Card-based layout with hover effects
 * - Emphasis on functionality and quick navigation
 */

interface Vehicle {
  id: number;
  name: string;
  price: number;
  topSpeed: number;
  acceleration: number;
  class: string;
  type: string;
  fuel: string;
  team: string;
}

export default function Vehicles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedFuel, setSelectedFuel] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"price" | "speed" | "acceleration">("price");

  const vehicles: Vehicle[] = database.vehicles;

  // Get unique types and fuels for filters
  const types = Array.from(new Set(vehicles.map((v) => v.type)));
  const fuels = Array.from(new Set(vehicles.map((v) => v.fuel)));

  // Filter and sort vehicles
  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter((v) => {
      const matchesSearch =
        v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.class.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !selectedType || v.type === selectedType;
      const matchesFuel = !selectedFuel || v.fuel === selectedFuel;
      return matchesSearch && matchesType && matchesFuel;
    });

    // Sort
    result.sort((a, b) => {
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "speed") return b.topSpeed - a.topSpeed;
      if (sortBy === "acceleration") return a.acceleration - b.acceleration;
      return 0;
    });

    return result;
  }, [searchTerm, selectedType, selectedFuel, sortBy]);

  const formatPrice = (price: number) => {
    if (price === 0) return "FREE";
    return `$${price.toLocaleString()}`;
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
          <h1 className="text-4xl font-bold text-white">Vehicle Database</h1>
          <p className="text-slate-400 mt-2">Browse and filter {filteredVehicles.length} vehicles</p>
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
              placeholder="Search vehicles by name or class..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>

          {/* Filter and Sort Controls */}
          <div className="grid md:grid-cols-4 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Vehicle Type</label>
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

            {/* Fuel Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Fuel Type</label>
              <select
                value={selectedFuel || ""}
                onChange={(e) => setSelectedFuel(e.target.value || null)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              >
                <option value="">All Fuels</option>
                {fuels.map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "price" | "speed" | "acceleration")}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              >
                <option value="price">Price (Low to High)</option>
                <option value="speed">Top Speed (High to Low)</option>
                <option value="acceleration">Acceleration (Fast to Slow)</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedType(null);
                  setSelectedFuel(null);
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

        {/* Vehicles Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <Card
                key={vehicle.id}
                className="bg-slate-800/50 border-slate-700 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all group cursor-pointer overflow-hidden"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition">
                      {vehicle.name}
                    </h3>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded">
                        {vehicle.type}
                      </span>
                      <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                        {vehicle.class}
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4 pb-4 border-b border-slate-700">
                    <p className="text-2xl font-bold text-cyan-400">
                      {formatPrice(vehicle.price)}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Top Speed</span>
                      <span className="font-semibold text-white">{vehicle.topSpeed} MPH</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">0-60</span>
                      <span className="font-semibold text-white">
                        {vehicle.acceleration === 0 ? "N/A" : `${vehicle.acceleration}s`}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Fuel</span>
                      <span className="font-semibold text-white flex items-center gap-1">
                        {vehicle.fuel === "Electric" ? (
                          <Zap className="w-4 h-4 text-yellow-400" />
                        ) : null}
                        {vehicle.fuel}
                      </span>
                    </div>
                  </div>

                  {/* Speed Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-slate-400">Performance</span>
                      <span className="text-xs text-slate-400">
                        {Math.round((vehicle.topSpeed / 162) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all"
                        style={{ width: `${(vehicle.topSpeed / 162) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No vehicles found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
