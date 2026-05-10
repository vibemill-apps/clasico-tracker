"use client";

import { useState } from "react";
import Map from "@/lib/components/Map";
import SidePanel from "@/lib/components/SidePanel";
import { regions, Region, getRegionStats } from "@/lib/data";

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const handleRegionClick = (id: string) => {
    const region = regions.find((r) => r.id === id);
    if (region) setSelectedRegion(region);
  };

  const stats = selectedRegion ? getRegionStats(selectedRegion.id) : null;

  return (
    <main className="flex h-screen w-full overflow-hidden bg-gray-900 text-white">
      {/* Map area */}
      <div className="flex-1 relative">
        <div className="absolute top-4 left-4 z-10">
          <h1 className="text-2xl font-bold tracking-tight">
            El Clásico Tracker
          </h1>
          <p className="text-sm text-gray-400">
            Barcelona vs Real Madrid · La Liga 2026
          </p>
        </div>
        <Map
          regions={regions}
          selectedId={selectedRegion?.id ?? null}
          hoveredId={hoveredRegion}
          onRegionClick={handleRegionClick}
          onRegionHover={setHoveredRegion}
        />
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-gray-800/80 rounded-lg px-3 py-2 text-xs space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span>Low activity</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span>Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span>High intensity</span>
          </div>
        </div>
      </div>

      {/* Side panel */}
      <aside className="w-80 bg-gray-800 border-l border-gray-700 overflow-y-auto">
        <SidePanel region={selectedRegion} stats={stats} />
      </aside>
    </main>
  );
}
// recheck this
