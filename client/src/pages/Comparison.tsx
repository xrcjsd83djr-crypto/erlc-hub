import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, X, Zap } from "lucide-react";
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

export default function Comparison() {
  const [comparisonType, setComparisonType] = useState<"vehicles" | "weapons">("vehicles");
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const vehicles: Vehicle[] = database.vehicles;
  const weapons: Weapon[] = database.weapons;

  const items = comparisonType === "vehicles" ? vehicles : weapons;

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      (item as any).name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm, comparisonType]);

  const selectedItemsData = items.filter((item) => selectedItems.includes(item.id));

  const toggleItemSelection = (id: number) => {
    setSelectedItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((i) => i !== id);
      } else if (prev.length < 3) {
        return [...prev, id];
      }
      return prev;
    });
  };

  const formatPrice = (price: number) => {
    if (price === 0) return "FREE";
    return `$${price.toLocaleString()}`;
  };

  const getWinner = (values: number[]) => {
    const maxVal = Math.max(...values);
    return values.map((v) => v === maxVal);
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
          <h1 className="text-4xl font-bold text-white">Comparison Tool</h1>
          <p className="text-slate-400 mt-2">Compare up to 3 items side-by-side</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Comparison Type Selector */}
        <div className="mb-8 flex gap-4">
          <Button
            onClick={() => {
              setComparisonType("vehicles");
              setSelectedItems([]);
            }}
            className={`px-6 py-2 rounded font-semibold transition ${
              comparisonType === "vehicles"
                ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            }`}
          >
            Compare Vehicles
          </Button>
          <Button
            onClick={() => {
              setComparisonType("weapons");
              setSelectedItems([]);
            }}
            className={`px-6 py-2 rounded font-semibold transition ${
              comparisonType === "weapons"
                ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            }`}
          >
            Compare Weapons
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Selection Panel */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/50 border-slate-700 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-4">
                Select {comparisonType === "vehicles" ? "Vehicles" : "Weapons"}
              </h2>
              <p className="text-slate-400 text-sm mb-4">
                Selected: {selectedItems.length}/3
              </p>

              {/* Search */}
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 mb-4 focus:border-cyan-400 focus:outline-none"
              />

              {/* Items List */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleItemSelection(item.id)}
                    className={`w-full text-left p-3 rounded transition ${
                      selectedItems.includes(item.id)
                        ? "bg-cyan-600/30 border border-cyan-400 text-cyan-100"
                        : "bg-slate-700/50 border border-slate-600 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    <p className="font-medium text-sm">{(item as any).name}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {formatPrice((item as any).price)}
                    </p>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Comparison Display */}
          <div className="lg:col-span-2">
            {selectedItemsData.length > 0 ? (
              <div className="grid gap-6">
                {comparisonType === "vehicles" ? (
                  <>
                    {/* Vehicle Comparison */}
                    <div className="space-y-4">
                      {/* Price Comparison */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Price</h3>
                        <div className="grid gap-4">
                          {(selectedItemsData as Vehicle[]).map((vehicle) => (
                            <div key={vehicle.id} className="flex items-center justify-between">
                              <span className="text-slate-300 font-medium">{vehicle.name}</span>
                              <span className="text-cyan-400 font-bold">
                                {formatPrice(vehicle.price)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </Card>

                      {/* Top Speed Comparison */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Top Speed</h3>
                        <div className="space-y-4">
                          {(selectedItemsData as Vehicle[]).map((vehicle) => {
                            const maxSpeed = Math.max(
                              ...(selectedItemsData as Vehicle[]).map((v) => v.topSpeed)
                            );
                            const isWinner = vehicle.topSpeed === maxSpeed;
                            return (
                              <div key={vehicle.id}>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-slate-300 font-medium">
                                    {vehicle.name}
                                  </span>
                                  <span
                                    className={`font-bold ${isWinner ? "text-green-400" : "text-slate-300"}`}
                                  >
                                    {vehicle.topSpeed} MPH
                                  </span>
                                </div>
                                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                                  <div
                                    className={`h-full transition-all ${
                                      isWinner
                                        ? "bg-gradient-to-r from-green-500 to-green-400"
                                        : "bg-gradient-to-r from-cyan-500 to-blue-500"
                                    }`}
                                    style={{ width: `${(vehicle.topSpeed / 162) * 100}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </Card>

                      {/* Acceleration Comparison */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">0-60 Acceleration</h3>
                        <div className="grid gap-4">
                          {(selectedItemsData as Vehicle[]).map((vehicle) => {
                            const minAccel = Math.min(
                              ...(selectedItemsData as Vehicle[])
                                .filter((v) => v.acceleration > 0)
                                .map((v) => v.acceleration)
                            );
                            const isWinner = vehicle.acceleration === minAccel && vehicle.acceleration > 0;
                            return (
                              <div key={vehicle.id} className="flex items-center justify-between">
                                <span className="text-slate-300 font-medium">{vehicle.name}</span>
                                <span
                                  className={`font-bold ${isWinner ? "text-green-400" : "text-slate-300"}`}
                                >
                                  {vehicle.acceleration === 0 ? "N/A" : `${vehicle.acceleration}s`}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </Card>

                      {/* Fuel Type */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Fuel Type</h3>
                        <div className="grid gap-4">
                          {(selectedItemsData as Vehicle[]).map((vehicle) => (
                            <div key={vehicle.id} className="flex items-center justify-between">
                              <span className="text-slate-300 font-medium">{vehicle.name}</span>
                              <span className="flex items-center gap-2 font-semibold text-white">
                                {vehicle.fuel === "Electric" ? (
                                  <Zap className="w-4 h-4 text-yellow-400" />
                                ) : null}
                                {vehicle.fuel}
                              </span>
                            </div>
                          ))}
                        </div>
                      </Card>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Weapon Comparison */}
                    <div className="space-y-4">
                      {/* Price Comparison */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Price</h3>
                        <div className="grid gap-4">
                          {(selectedItemsData as Weapon[]).map((weapon) => (
                            <div key={weapon.id} className="flex items-center justify-between">
                              <span className="text-slate-300 font-medium">{weapon.name}</span>
                              <span className="text-cyan-400 font-bold">
                                {formatPrice(weapon.price)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </Card>

                      {/* Damage Comparison */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Damage</h3>
                        <div className="space-y-4">
                          {(selectedItemsData as Weapon[]).map((weapon) => {
                            const maxDamage = Math.max(
                              ...(selectedItemsData as Weapon[])
                                .filter((w) => w.damage > 0)
                                .map((w) => w.damage)
                            );
                            const isWinner = weapon.damage === maxDamage && weapon.damage > 0;
                            return (
                              <div key={weapon.id}>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-slate-300 font-medium">{weapon.name}</span>
                                  <span
                                    className={`font-bold ${isWinner ? "text-green-400" : "text-slate-300"}`}
                                  >
                                    {weapon.damage === 0 ? "TBA" : weapon.damage.toFixed(1)}
                                  </span>
                                </div>
                                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                                  <div
                                    className={`h-full transition-all ${
                                      isWinner
                                        ? "bg-gradient-to-r from-green-500 to-green-400"
                                        : "bg-gradient-to-r from-red-500 to-orange-500"
                                    }`}
                                    style={{
                                      width:
                                        weapon.damage === 0
                                          ? "0%"
                                          : `${Math.min((weapon.damage / 80) * 100, 100)}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </Card>

                      {/* Fire Rate Comparison */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Fire Rate</h3>
                        <div className="space-y-4">
                          {(selectedItemsData as Weapon[]).map((weapon) => {
                            const maxFireRate = Math.max(
                              ...(selectedItemsData as Weapon[])
                                .filter((w) => w.fireRate > 0)
                                .map((w) => w.fireRate)
                            );
                            const isWinner = weapon.fireRate === maxFireRate && weapon.fireRate > 0;
                            return (
                              <div key={weapon.id}>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-slate-300 font-medium">{weapon.name}</span>
                                  <span
                                    className={`font-bold ${isWinner ? "text-green-400" : "text-slate-300"}`}
                                  >
                                    {weapon.fireRate === 0 ? "TBA" : `${weapon.fireRate} RPM`}
                                  </span>
                                </div>
                                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                                  <div
                                    className={`h-full transition-all ${
                                      isWinner
                                        ? "bg-gradient-to-r from-green-500 to-green-400"
                                        : "bg-gradient-to-r from-yellow-500 to-cyan-500"
                                    }`}
                                    style={{
                                      width:
                                        weapon.fireRate === 0
                                          ? "0%"
                                          : `${Math.min((weapon.fireRate / 1200) * 100, 100)}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </Card>

                      {/* Magazine Size */}
                      <Card className="bg-slate-800/50 border-slate-700 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Magazine Size</h3>
                        <div className="grid gap-4">
                          {(selectedItemsData as Weapon[]).map((weapon) => {
                            const maxMagSize = Math.max(
                              ...(selectedItemsData as Weapon[]).map((w) => w.magSize)
                            );
                            const isWinner = weapon.magSize === maxMagSize;
                            return (
                              <div key={weapon.id} className="flex items-center justify-between">
                                <span className="text-slate-300 font-medium">{weapon.name}</span>
                                <span
                                  className={`font-bold ${isWinner ? "text-green-400" : "text-slate-300"}`}
                                >
                                  {weapon.magSize}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </Card>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Card className="bg-slate-800/50 border-slate-700 p-12 text-center">
                <p className="text-slate-400 text-lg">
                  Select {comparisonType === "vehicles" ? "vehicles" : "weapons"} to compare
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
