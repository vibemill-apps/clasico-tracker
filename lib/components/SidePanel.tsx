"use client";

import { Region, RegionStats } from "@/lib/data";

interface SidePanelProps {
  region: Region | null;
  stats: RegionStats | null;
}

export default function SidePanel({ region, stats }: SidePanelProps) {
  if (!region || !stats) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Region Details</h2>
        <p className="text-gray-400">
          Click a region on the map to view match statistics and events.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{region.name}</h2>
        <p className="text-sm text-gray-400">
          Match impact intensity: {region.intensity}/100
        </p>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-700 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Total Events</p>
          <p className="text-2xl font-bold">{stats.totalEvents}</p>
        </div>
        <div className="bg-gray-700 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Goals</p>
          <p className="text-2xl font-bold text-green-400">{stats.goals}</p>
        </div>
        <div className="bg-gray-700 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Cards</p>
          <p className="text-2xl font-bold text-yellow-400">{stats.cards}</p>
        </div>
        <div className="bg-gray-700 rounded p-3">
          <p className="text-xs text-gray-400 uppercase">Fouls</p>
          <p className="text-2xl font-bold text-red-400">{stats.fouls}</p>
        </div>
      </div>

      {/* Event timeline (mini-chart) */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-2">
          Event Timeline
        </h3>
        <div className="bg-gray-700 rounded p-3">
          {stats.events.length === 0 ? (
            <p className="text-gray-500 text-sm">No events recorded.</p>
          ) : (
            <ul className="space-y-2">
              {stats.events.map((event, idx) => (
                <li key={idx} className="flex gap-2 text-sm">
                  <span className="text-gray-400 w-8 shrink-0">
                    {event.minute}&apos;
                  </span>
                  <span
                    className={`font-medium ${
                      event.team === "Barcelona"
                        ? "text-blue-400"
                        : "text-purple-400"
                    }`}
                  >
                    {event.type}
                  </span>
                  <span className="text-gray-300">{event.description}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
