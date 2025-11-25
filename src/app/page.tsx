"use client";

import { useState } from "react";
import ImageUpload from "@/components/ImageUpload";
import StyleSelector, { GardenStyle } from "@/components/StyleSelector";
import SeasonSelector, { Season } from "@/components/SeasonSelector";
import LightingSelector, { Lighting } from "@/components/LightingSelector";
import ComparisonSlider from "@/components/ComparisonSlider";
import { Sprout, Wand2, Download, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<GardenStyle | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<Season | null>(null);
  const [selectedLighting, setSelectedLighting] = useState<Lighting | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!selectedImage || !selectedStyle) return;

    setIsGenerating(true);

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.readAsDataURL(selectedImage);
      reader.onload = async () => {
        const base64Image = reader.result as string;

        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image: base64Image,
            style: selectedStyle,
            season: selectedSeason,
            lighting: selectedLighting,
          }),
        });

        const data = await response.json();

        if (data.success) {
          // For now, we still mock the result on the client side because the API 
          // is in "mock" mode until credentials are provided.
          // In the future: setGeneratedImage(data.image);
          setGeneratedImage(URL.createObjectURL(selectedImage));
        } else {
          alert("Failed to generate: " + data.error);
        }

        setIsGenerating(false);
      };
    } catch (error) {
      console.error(error);
      setIsGenerating(false);
      alert("Something went wrong");
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedStyle(null);
    setSelectedSeason(null);
    setSelectedLighting(null);
    setGeneratedImage(null);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-green-100">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="p-2 bg-green-600 rounded-lg text-white">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">GardenAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-green-600 transition-colors">How it works</a>
            <a href="#" className="hover:text-green-600 transition-colors">Gallery</a>
            <button className="px-4 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors">
              Sign In
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 md:py-20 space-y-12">
        {/* Hero Section */}
        {!generatedImage && (
          <div className="text-center space-y-6 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900">
              Redesign your garden <br />
              <span className="text-green-600">in seconds</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Upload a photo of your outdoor space and let our AI architect reimagine it in different styles. From English Cottage to Zen Garden.
            </p>
          </div>
        )}

        {/* Main Content Area */}
        <div className="space-y-8">
          {generatedImage && selectedImage ? (
            <div className="space-y-8 animate-in fade-in zoom-in duration-500">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-gray-900">Your New Garden</h2>
                <p className="text-gray-500">Drag the slider to compare</p>
              </div>

              <div className="max-w-4xl mx-auto">
                <ComparisonSlider
                  beforeImage={URL.createObjectURL(selectedImage)}
                  afterImage={generatedImage}
                />
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setGeneratedImage(null)}
                  className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 hover:bg-gray-50 font-medium transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Another Style
                </button>
                <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 text-white hover:bg-green-500 font-medium transition-colors shadow-lg hover:shadow-xl">
                  <Download className="w-4 h-4" />
                  Download Design
                </button>
              </div>
            </div>
          ) : (
            <>
              <ImageUpload
                selectedImage={selectedImage}
                onImageSelect={setSelectedImage}
                onClear={handleReset}
              />

              {selectedImage && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-semibold text-gray-900">Choose a Style</h2>
                    <p className="text-gray-500">Select a design aesthetic for your new garden</p>
                  </div>

                  <StyleSelector
                    selectedStyle={selectedStyle}
                    onSelect={setSelectedStyle}
                  />

                  <div className="flex flex-col items-center gap-4 pt-4">
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Customize Atmosphere</p>
                    <div className="flex flex-col gap-4 items-center">
                      <SeasonSelector
                        selectedSeason={selectedSeason}
                        onSelect={setSelectedSeason}
                      />
                      <LightingSelector
                        selectedLighting={selectedLighting}
                        onSelect={setSelectedLighting}
                      />
                    </div>
                  </div>

                  <div className="flex justify-center pt-4">
                    <button
                      onClick={handleGenerate}
                      disabled={!selectedStyle || isGenerating}
                      className={cn(
                        "flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95",
                        !selectedStyle || isGenerating
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-green-600 text-white hover:bg-green-500"
                      )}
                    >
                      {isGenerating ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Dreaming up your garden...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-5 h-5" />
                          Generate Design
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
