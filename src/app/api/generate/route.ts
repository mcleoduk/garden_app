import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const { image, style, season, lighting, prompt } = await request.json();

        if (!image || !style) {
            return NextResponse.json(
                { error: "Image and style are required" },
                { status: 400 }
            );
        }

        // Construct the prompt based on the selected style
        const stylePrompts: Record<string, string> = {
            "Modern": "modern minimalist garden, clean lines, geometric shapes, structured planting, high quality, photorealistic",
            "Cottage": "english cottage garden, overflowing flowers, rustic stone paths, romantic atmosphere, high quality, photorealistic",
            "Zen": "japanese zen garden, raked sand, mossy rocks, manicured pine trees, peaceful, high quality, photorealistic",
            "Desert": "desert xeriscape garden, succulents, gravel, drought tolerant plants, warm tones, high quality, photorealistic",
            "Tropical": "lush tropical garden, large leaves, vibrant flowers, jungle vibes, high quality, photorealistic"
        };

        let basePrompt = stylePrompts[style] || "beautiful garden design, high quality, photorealistic";

        // Add season to prompt if selected
        if (season) {
            basePrompt += `, ${season.toLowerCase()} season, ${season.toLowerCase()} lighting and foliage`;
        }

        // Add lighting to prompt if selected
        if (lighting) {
            if (lighting === "Daylight") {
                basePrompt += ", bright natural daylight, sunny";
            } else if (lighting === "Golden Hour") {
                basePrompt += ", golden hour lighting, warm sunset glow, long shadows";
            } else if (lighting === "Night") {
                basePrompt += ", night time, garden lighting, cozy atmosphere, dark sky";
            } else if (lighting === "Festive") {
                basePrompt += ", festive string lights, warm ambiance, evening party atmosphere";
            }
        }

        const fullPrompt = `Redesign this outdoor space as a ${basePrompt}. Preserve the main structures (house, fences) but replace the landscaping.`;

        // TODO: Integrate Replicate API here
        // const output = await replicate.run(...)

        // Mock response for now
        await new Promise((resolve) => setTimeout(resolve, 2000));

        return NextResponse.json({
            success: true,
            // In reality this would be the output URL from Replicate
            // For now we just echo back a success message, the frontend mocks the image
            message: "Image generated successfully",
        });

    } catch (error) {
        console.error("Generation error:", error);
        return NextResponse.json(
            { error: "Failed to generate image" },
            { status: 500 }
        );
    }
}
