"use client";

import { Region, getIntensityColor } from "@/lib/data";

interface MapProps {
  regions: Region[];
  selectedId: string | null;
  hoveredId: string | null;
  onRegionClick: (id: string) => void;
  onRegionHover: (id: string | null) => void;
}

export default function Map({
  regions,
  selectedId,
  hoveredId,
  onRegionClick,
  onRegionHover,
}: MapProps) {
  // Helper to compute centroid from SVG path string (absolute coordinates only)
  function getCentroid(path: string): { cx: number; cy: number } {
    // Extract all numbers from the path
    const numbers = path.match(/\d+\.?\d*/g)?.map(Number) ?? [];
    // Group into pairs (x, y)
    const points: [number, number][] = [];
    for (let i = 0; i < numbers.length - 1; i += 2) {
      points.push([numbers[i], numbers[i + 1]]);
    }
    if (points.length === 0) return { cx: 0, cy: 0 };
    const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
    const cy = points.reduce((s, p) => s + p[1], 0) / points.length;
    return { cx, cy };
  }

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {regions.map((region) => {
        const isSelected = region.id === selectedId;
        const isHovered = region.id === hoveredId;
        const baseColor = getIntensityColor(region.intensity);
        const fillColor = isSelected
          ? "#818cf8"
          : isHovered
          ? "#a5b4fc"
          : baseColor;
        const strokeColor = isSelected ? "#fff" : "#374151";
        const strokeWidth = isSelected ? 3 : 1.5;

        return (
          <path
            key={region.id}
            d={region.path}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            className="cursor-pointer transition-all duration-200"
            onClick={() => onRegionClick(region.id)}
            onMouseEnter={() => onRegionHover(region.id)}
            onMouseLeave={() => onRegionHover(null)}
          />
        );
      })}
      {/* Region labels */}
      {regions.map((region) => {
        const { cx, cy } = getCentroid(region.path);
        return (
          <text
            key={region.id + "-label"}
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="middle"
            className="pointer-events-none text-xs font-semibold"
            fill="white"
            style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.8)" }}
          >
            {region.name}
          </text>
        );
      })}
    </svg>
  );
}
