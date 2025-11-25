"use client";

import { cn } from "@/lib/utils";
import { CloudRain, Sun, CloudFog, Snowflake } from "lucide-react";

export type Season = "Spring" | "Summer" | "Autumn" | "Winter";

interface SeasonSelectorProps {
    selectedSeason: Season | null;
    onSelect: (season: Season) => void;
}

const SEASONS: { id: Season; label: string; icon: React.ElementType; color: string }[] = [
    { id: "Spring", label: "Spring", icon: CloudRain, color: "text-pink-500 bg-pink-50 border-pink-200" },
    { id: "Summer", label: "Summer", icon: Sun, color: "text-amber-500 bg-amber-50 border-amber-200" },
    { id: "Autumn", label: "Autumn", icon: CloudFog, color: "text-orange-600 bg-orange-50 border-orange-200" },
    { id: "Winter", label: "Winter", icon: Snowflake, color: "text-sky-500 bg-sky-50 border-sky-200" },
];

export default function SeasonSelector({ selectedSeason, onSelect }: SeasonSelectorProps) {
    return (
        <div className="flex flex-wrap justify-center gap-3">
            {SEASONS.map((season) => {
                const Icon = season.icon;
                const isSelected = selectedSeason === season.id;

                return (
                    <button
                        key={season.id}
                        onClick={() => onSelect(season.id)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200",
                            isSelected
                                ? cn(season.color, "border-current shadow-sm scale-105")
                                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        )}
                    >
                        <Icon className={cn("w-4 h-4", isSelected ? "fill-current" : "")} />
                        <span className="font-medium">{season.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
