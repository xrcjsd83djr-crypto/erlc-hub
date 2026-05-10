import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, Plus, Trash2, Share2, Copy } from "lucide-react";
import database from "@/data/database.json";

interface Build {
  id: string;
  name: string;
  vehicleId: number;
  weaponId: number;
  totalCost: number;
  createdAt: number;
}

export default function Builds() {
  const [builds, setBuilds] = useState<Build[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const [selectedWeapon, setSelectedWeapon] = useState<number | null>(null);
  const [buildName, setBuildName] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const vehicles = database.vehicles;
  const weapons = database.weapons;

  // Load builds from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("erlc_builds");
    if (saved) {
      try {
        setBuilds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load builds");
      }
    }
  }, []);

  // Save builds to localStorage
  const saveBuilds = (newBuilds: Build[]) => {
    setBuilds(newBuilds);
    localStorage.setItem("erlc_builds", JSON.stringify(newBuilds));
  };

  const createBuild = () => {
    if (!selectedVehicle || !selectedWeapon || !buildName.trim()) {
      alert("Please select a vehicle, weapon, and enter a build name");
      return;
    }

    const vehicle = vehicles.find((v) => v.id === selectedVehicle);
    const weapon = weapons.find((w) => w.id === selectedWeapon);

    if (!vehicle || !weapon) return;

    const newBuild: Build = {
      id: Date.now().toString(),
      name: buildName,
      vehicleId: selectedVehicle,
      weaponId: selectedWeapon,
      totalCost: vehicle.price + weapon.price,
      createdAt: Date.now(),
    };

    saveBuilds([...builds, newBuild]);
    setBuildName("");
    setSelectedVehicle(null);
    setSelectedWeapon(null);
  };

  const deleteBuild = (id: string) => {
    saveBuilds(builds.filter((b) => b.id !== id));
  };

  const copyBuildUrl = (build: Build) => {
    const url = `${window.location.origin}?build=${build.id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(build.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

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
          <h1 className="text-4xl font-bold text-white">My Builds</h1>
          <p className="text-slate-400 mt-2">Create and save your favorite vehicle + weapon loadouts</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Build Creator */}
          <Card className="lg:col-span-1 bg-slate-800/50 border-slate-700 p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-white mb-4">Create Build</h2>

            {/* Build Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-2">Build Name</label>
              <input
                type="text"
                placeholder="e.g., Bank Heist Setup"
                value={buildName}
                onChange={(e) => setBuildName(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {/* Vehicle Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-2">Vehicle</label>
              <select
                value={selectedVehicle || ""}
                onChange={(e) => setSelectedVehicle(e.target.value ? parseInt(e.target.value) : null)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none max-h-48"
              >
                <option value="">Select Vehicle</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} - {v.price === 0 ? "FREE" : `$${v.price.toLocaleString()}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Weapon Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-2">Weapon</label>
              <select
                value={selectedWeapon || ""}
                onChange={(e) => setSelectedWeapon(e.target.value ? parseInt(e.target.value) : null)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:border-cyan-400 focus:outline-none max-h-48"
              >
                <option value="">Select Weapon</option>
                {weapons.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name} - {w.price === 0 ? "FREE" : `$${w.price.toLocaleString()}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Total Cost Preview */}
            {selectedVehicle && selectedWeapon && (
              <div className="mb-4 p-3 bg-cyan-500/10 border border-cyan-500/30 rounded">
                <p className="text-sm text-slate-300">Total Cost</p>
                <p className="text-2xl font-bold text-cyan-400">
                  {formatPrice(
                    (vehicles.find((v) => v.id === selectedVehicle)?.price || 0) +
                      (weapons.find((w) => w.id === selectedWeapon)?.price || 0)
                  )}
                </p>
              </div>
            )}

            <Button onClick={createBuild} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create Build
            </Button>
          </Card>

          {/* Builds List */}
          <div className="lg:col-span-2">
            {builds.length > 0 ? (
              <div className="space-y-4">
                {builds.map((build) => {
                  const vehicle = vehicles.find((v) => v.id === build.vehicleId);
                  const weapon = weapons.find((w) => w.id === build.weaponId);

                  return (
                    <Card
                      key={build.id}
                      className="bg-slate-800/50 border-slate-700 hover:border-cyan-400/50 p-6 transition"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white">{build.name}</h3>
                          <p className="text-sm text-slate-400 mt-1">
                            Created {new Date(build.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => copyBuildUrl(build)}
                            className="p-2 hover:bg-slate-700 rounded transition"
                            title="Copy share link"
                          >
                            {copiedId === build.id ? (
                              <Copy className="w-4 h-4 text-green-400" />
                            ) : (
                              <Share2 className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                            )}
                          </button>
                          <button
                            onClick={() => deleteBuild(build.id)}
                            className="p-2 hover:bg-red-500/20 rounded transition"
                            title="Delete build"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-slate-700/30 p-4 rounded">
                          <p className="text-xs text-slate-400 mb-1">Vehicle</p>
                          <p className="font-semibold text-white">{vehicle?.name}</p>
                          <p className="text-sm text-cyan-400 mt-1">{formatPrice(vehicle?.price || 0)}</p>
                        </div>
                        <div className="bg-slate-700/30 p-4 rounded">
                          <p className="text-xs text-slate-400 mb-1">Weapon</p>
                          <p className="font-semibold text-white">{weapon?.name}</p>
                          <p className="text-sm text-cyan-400 mt-1">{formatPrice(weapon?.price || 0)}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                        <span className="text-slate-400">Total Investment</span>
                        <span className="text-2xl font-bold text-cyan-400">{formatPrice(build.totalCost)}</span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="bg-slate-800/50 border-slate-700 p-12 text-center">
                <p className="text-slate-400 text-lg">No builds yet. Create your first one!</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
