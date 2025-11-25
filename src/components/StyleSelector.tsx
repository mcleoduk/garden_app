"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export type GardenStyle = "Modern" | "Cottage" | "Zen" | "Desert" | "Tropical";

interface StyleSelectorProps {
    selectedStyle: GardenStyle | null;
    onSelect: (style: GardenStyle) => void;
}

const STYLES: { id: GardenStyle; label: string; description: string; color: string }[] = [
    { id: "Modern", label: "Modern Minimalist", description: "Clean lines, geometric shapes, and structured planting.", color: "bg-slate-100" },
    { id: "Cottage", label: "English Cottage", description: "Romantic, overflowing flowers, and rustic charm.", color: "bg-rose-50" },
    { id: "Zen", label: "Japanese Zen", description: "Peaceful, rocks, moss, and careful pruning.", color: "bg-stone-100" },
    { id: "Desert", label: "Desert Xeriscape", description: "Drought-tolerant, succulents, and gravel.", color: "bg-orange-50" },
    { id: "Tropical", label: "Lush Tropical", description: "Big leaves, vibrant colors, and jungle vibes.", color: "bg-emerald-50" },
];

export default function StyleSelector({ selectedStyle, onSelect }: StyleSelectorProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mx-auto">
            {STYLES.map((style) => (
                <button
                    key={style.id}
                    onClick={() => onSelect(style.id)}
                    className={cn(
                        "relative p-6 rounded-xl text-left transition-all duration-200 border-2 group hover:shadow-md",
                        selectedStyle === style.id
                            ? "border-green-600 bg-white shadow-md ring-1 ring-green-600"
                            : "border-transparent bg-gray-50 hover:bg-white hover:border-gray-200"
                    )}
                >
                    <div className={cn("w-12 h-12 rounded-full mb-4 flex items-center justify-center", style.color)}>
                        {/* Placeholder for icon/image */}
                        <div className="w-6 h-6 rounded-full bg-current opacity-20" />
                    </div>

                    <h3 className="font-semibold text-gray-900 mb-1">{style.label}</h3>
                    <p className="text-sm text-gray-500">{style.description}</p>

                    {selectedStyle === style.id && (
                        <div className="absolute top-4 right-4 p-1 bg-green-600 rounded-full text-white animate-in zoom-in duration-200">
                            <Check className="w-3 h-3" />
                        </div>
                    )}
                </button>
            ))}
        </div>
    );
}
