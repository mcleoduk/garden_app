"use client";

import { cn } from "@/lib/utils";
import { Sun, Moon, Lightbulb, Flame } from "lucide-react";

export type Lighting = "Daylight" | "Golden Hour" | "Night" | "Festive";

interface LightingSelectorProps {
    selectedLighting: Lighting | null;
    onSelect: (lighting: Lighting) => void;
}

const LIGHTING_OPTIONS: { id: Lighting; label: string; icon: React.ElementType; color: string }[] = [
    { id: "Daylight", label: "Daylight", icon: Sun, color: "text-yellow-500 bg-yellow-50 border-yellow-200" },
    { id: "Golden Hour", label: "Golden Hour", icon: Sun, color: "text-orange-500 bg-orange-50 border-orange-200" },
    { id: "Night", label: "Night (Security)", icon: Moon, color: "text-indigo-500 bg-indigo-50 border-indigo-200" },
    { id: "Festive", label: "Festive Lights", icon: Flame, color: "text-purple-500 bg-purple-50 border-purple-200" },
];

export default function LightingSelector({ selectedLighting, onSelect }: LightingSelectorProps) {
    return (
        <div className="flex flex-wrap justify-center gap-3">
            {LIGHTING_OPTIONS.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedLighting === option.id;

                return (
                    <button
                        key={option.id}
                        onClick={() => onSelect(option.id)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200",
                            isSelected
                                ? cn(option.color, "border-current shadow-sm scale-105")
                                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        )}
                    >
                        <Icon className={cn("w-4 h-4", isSelected ? "fill-current" : "")} />
                        <span className="font-medium">{option.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
