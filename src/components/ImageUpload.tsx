"use client";

import { useState, useRef } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface ImageUploadProps {
    onImageSelect: (file: File) => void;
    selectedImage: File | null;
    onClear: () => void;
}

export default function ImageUpload({ onImageSelect, selectedImage, onClear }: ImageUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onImageSelect(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onImageSelect(e.target.files[0]);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            {selectedImage ? (
                <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video bg-gray-50">
                    <Image
                        src={URL.createObjectURL(selectedImage)}
                        alt="Selected garden"
                        fill
                        className="object-cover"
                    />
                    <button
                        onClick={onClear}
                        className="absolute top-2 right-2 p-1.5 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 transition-colors shadow-sm"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            ) : (
                <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        "relative group cursor-pointer flex flex-col items-center justify-center w-full aspect-video rounded-2xl border-2 border-dashed transition-all duration-200 ease-in-out",
                        isDragging
                            ? "border-green-500 bg-green-50/50 scale-[1.02]"
                            : "border-gray-300 hover:border-green-400 hover:bg-gray-50"
                    )}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept="image/*"
                        className="hidden"
                    />

                    <div className="flex flex-col items-center gap-4 text-center p-6">
                        <div className={cn(
                            "p-4 rounded-full transition-colors",
                            isDragging ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500 group-hover:bg-green-50 group-hover:text-green-500"
                        )}>
                            <Upload className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-lg font-medium text-gray-700">
                                Upload a photo of your garden
                            </p>
                            <p className="text-sm text-gray-500">
                                Drag and drop or click to browse
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
