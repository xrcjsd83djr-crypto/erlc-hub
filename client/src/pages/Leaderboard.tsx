import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, Trophy, TrendingUp, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

interface LeaderboardEntry {
  rank: number;
  username: string;
  kills: number;
  arrests: number;
  score: number;
  level: string;
  server: string;
}

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState<"kills" | "arrests" | "overall">("overall");

  const mockData: LeaderboardEntry[] = [
    { rank: 1, username: "ShadowKing", kills: 1250, arrests: 450, score: 8750, level: "Legend", server: "Main" },
    { rank: 2, username: "CriminalMaster", kills: 1180, arrests: 380, score: 8420, level: "Prestige", server: "Main" },
    { rank: 3, username: "PoliceChief", kills: 980, arrests: 520, score: 8100, level: "Prestige", server: "Main" },
    { rank: 4, username: "SpeedDemon", kills: 850, arrests: 290, score: 7650, level: "Elite", server: "Alt" },
    { rank: 5, username: "HeistKing", kills: 920, arrests: 410, score: 7580, level: "Elite", server: "Main" },
  ];

  const sortedData = [...mockData].sort((a, b) => {
    if (activeTab === "kills") return b.kills - a.kills;
    if (activeTab === "arrests") return b.arrests - a.arrests;
    return b.score - a.score;
  });

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="border-b border-black/10 bg-white sticky top-0 z-40">
        <div className="container max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="flex items-center gap-2 text-[#d4af37] hover:text-[#c9a227] smooth-transition mb-4">
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </a>
          </Link>
          <div className="flex items-center gap-4">
            <Trophy className="w-8 h-8 text-[#d4af37]" />
            <div>
              <h1 className="text-4xl font-bold">Community Leaderboard</h1>
              <p className="text-black/60 mt-2">Track top players across all servers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-black/10">
          {["overall", "kills", "arrests"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-3 font-semibold smooth-transition border-b-2 ${
                activeTab === tab
                  ? "text-[#d4af37] border-[#d4af37]"
                  : "text-black/60 border-transparent hover:text-black"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="space-y-4">
          {sortedData.map((entry) => (
            <Card
              key={entry.rank}
              className="bg-white border border-black/10 p-6 luxury-hover flex items-center justify-between"
            >
              <div className="flex items-center gap-6 flex-1">
                <div className="text-center">
                  {entry.rank === 1 ? (
                    <div className="text-3xl font-bold text-[#d4af37]">🥇</div>
                  ) : entry.rank === 2 ? (
                    <div className="text-3xl font-bold text-gray-400">🥈</div>
                  ) : entry.rank === 3 ? (
                    <div className="text-3xl font-bold text-orange-600">🥉</div>
                  ) : (
                    <div className="text-2xl font-bold text-black/40">#{entry.rank}</div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{entry.username}</h3>
                  <div className="flex gap-4 mt-2 text-sm text-black/60">
                    <span className="px-2 py-1 bg-black/5 rounded">{entry.level}</span>
                    <span className="px-2 py-1 bg-black/5 rounded">{entry.server} Server</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-8 text-right">
                <div>
                  <p className="text-sm text-black/60">Kills</p>
                  <p className="text-2xl font-bold text-red-600">{entry.kills}</p>
                </div>
                <div>
                  <p className="text-sm text-black/60">Arrests</p>
                  <p className="text-2xl font-bold text-blue-600">{entry.arrests}</p>
                </div>
                <div>
                  <p className="text-sm text-black/60">Score</p>
                  <p className="text-2xl font-bold text-[#d4af37]">{entry.score}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="bg-black text-white p-8 mt-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <TrendingUp className="w-8 h-8 text-[#d4af37] mb-4" />
              <h3 className="font-bold mb-2">Real-Time Updates</h3>
              <p className="text-white/60">Leaderboard updates every hour with latest player stats</p>
            </div>
            <div>
              <Users className="w-8 h-8 text-[#d4af37] mb-4" />
              <h3 className="font-bold mb-2">Cross-Server Tracking</h3>
              <p className="text-white/60">Aggregate stats from all major ERLC private servers</p>
            </div>
            <div>
              <Trophy className="w-8 h-8 text-[#d4af37] mb-4" />
              <h3 className="font-bold mb-2">Competitive Rankings</h3>
              <p className="text-white/60">Compete with the best players in the community</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
