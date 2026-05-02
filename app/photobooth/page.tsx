"use client";

import { useState } from "react";
import { LightsOut } from "@/components/photobooth/LightsOut";
import { CanvasArea } from "@/components/photobooth/CanvasArea";
import { Controls } from "@/components/photobooth/Controls";
import { CameraPreview } from "@/components/photobooth/CameraPreview";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function PhotoboothPage() {
  const [isStarted, setIsStarted] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [userImages, setUserImages] = useState<(string | null)[]>([null, null, null, null]);
  const [activeSlot, setActiveSlot] = useState(0);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [frameImage, setFrameImage] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const newImages = [...userImages];
        newImages[activeSlot] = reader.result as string;
        setUserImages(newImages);
        // Auto-advance slot if possible
        if (activeSlot < 3) setActiveSlot(activeSlot + 1);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = (image: string) => {
    const newImages = [...userImages];
    newImages[activeSlot] = image;
    setUserImages(newImages);
    setIsCameraOpen(false);
    // Auto-advance slot if possible
    if (activeSlot < 3) setActiveSlot(activeSlot + 1);
  };

  const handleDownload = () => {
    const canvas = document.querySelector("canvas");
    if (canvas) {
      const link = document.createElement("a");
      link.download = `pitlane-${orientation}.jpg`;
      link.href = canvas.toDataURL("image/jpeg", 0.9);
      link.click();
    }
  };

  if (!isStarted) {
    return <LightsOut onComplete={() => setIsStarted(true)} />;
  }

  return (
    <div className="min-h-screen bg-muted/30 py-10 fade-in">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="font-semibold gap-2">
              <ChevronLeft className="w-4 h-4" /> Kembali
            </Button>
          </Link>
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
            Step 2 of 3: Sesuaikan Foto ({activeSlot + 1}/4)
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start">
          {/* Left: Canvas Area */}
          <CanvasArea 
            userImages={userImages}
            frameImage={frameImage}
            scale={scale}
            position={position}
            orientation={orientation}
            activeSlot={activeSlot}
          />

          {/* Right: Controls */}
          <Controls 
            onImageUpload={handleImageUpload}
            onCameraClick={() => setIsCameraOpen(true)}
            onFrameSelect={setFrameImage}
            scale={scale}
            onScaleChange={setScale}
            onDownload={handleDownload}
            onShare={() => alert("QR Code Sharing feature coming soon!")}
            orientation={orientation}
            onOrientationChange={setOrientation}
            activeSlot={activeSlot}
            onSlotSelect={setActiveSlot}
            userImages={userImages}
          />
        </div>

        <CameraPreview 
          isOpen={isCameraOpen} 
          onClose={() => setIsCameraOpen(false)} 
          onCapture={handleCameraCapture} 
        />
      </div>
    </div>
  );
}
