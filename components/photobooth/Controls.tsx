"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { Camera, Upload, Download, Share2 } from "lucide-react";

interface ControlsProps {
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCameraClick: () => void;
  onFrameSelect: (url: string) => void;
  scale: number;
  onScaleChange: (val: number) => void;
  onDownload: () => void;
  onShare: () => void;
  orientation: "portrait" | "landscape";
  onOrientationChange: (val: "portrait" | "landscape") => void;
  activeSlot: number;
  onSlotSelect: (val: number) => void;
  userImages: (string | null)[];
}

const F1_DRIVERS = [
  { id: 'custom-frame', name: 'Race Grid', team: 'Mixed', frame: 'https://lh3.googleusercontent.com/d/1YrMSvKL9GT2XquOjLXDRVAObwP5CWPsP' },
  { id: 'leclerc', name: 'Leclerc', team: 'Ferrari', frame: 'https://via.placeholder.com/360x1060?text=Leclerc+Portrait' },
  { id: 'norris', name: 'Norris', team: 'McLaren', frame: 'https://via.placeholder.com/360x1060?text=Norris+Portrait' },
];

const MOTOGP_DRIVERS = [
  { id: 'marquez', name: 'Marquez', team: 'Gresini', frame: 'https://via.placeholder.com/360x1060?text=Marquez+Portrait' },
];

export function Controls({ 
  onImageUpload, 
  onCameraClick,
  onFrameSelect, 
  scale, 
  onScaleChange,
  onDownload,
  onShare,
  orientation,
  onOrientationChange,
  activeSlot,
  onSlotSelect,
  userImages
}: ControlsProps) {
  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Orientation Toggle */}
      <Card className="p-4">
        <h3 className="font-bold text-xs mb-3 italic uppercase text-muted-foreground">0. Pilih Layout</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button 
            variant={orientation === "portrait" ? "default" : "outline"} 
            size="sm"
            onClick={() => onOrientationChange("portrait")}
            className="font-bold italic"
          >
            PORTRAIT (1x4)
          </Button>
          <Button 
            variant={orientation === "landscape" ? "default" : "outline"} 
            size="sm"
            onClick={() => onOrientationChange("landscape")}
            className="font-bold italic"
          >
            LANDSCAPE (2x2)
          </Button>
        </div>
      </Card>

      {/* Slot Management */}
      <Card className="p-4">
        <h3 className="font-bold text-xs mb-3 italic uppercase text-muted-foreground">1. Pilih Slot Foto ({activeSlot + 1}/4)</h3>
        <div className="grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => onSlotSelect(i)}
              className={`aspect-square rounded-md border-2 transition-all flex flex-col items-center justify-center overflow-hidden ${
                activeSlot === i ? "border-foreground bg-muted" : "border-transparent bg-muted/50"
              }`}
            >
              {userImages[i] ? (
                <img src={userImages[i]!} alt={`Slot ${i+1}`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[10px] font-bold">Slot {i+1}</span>
              )}
              {activeSlot === i && (
                <div className="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full translate-x-1/2 -translate-y-1/2" />
              )}
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="font-bold text-xs mb-3 italic uppercase text-muted-foreground">2. Pilih Frame</h3>
        <Tabs defaultValue="f1" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="f1" className="font-bold text-xs">F1</TabsTrigger>
            <TabsTrigger value="motogp" className="font-bold text-xs">MotoGP</TabsTrigger>
          </TabsList>
          <TabsContent value="f1" className="grid grid-cols-4 gap-2">
            {F1_DRIVERS.map(d => (
              <button 
                key={d.id}
                onClick={() => onFrameSelect(d.frame)}
                className="aspect-[3/4] bg-muted rounded-md border-2 border-transparent hover:border-foreground transition-all overflow-hidden text-[10px] flex items-center justify-center font-bold text-center p-1"
              >
                {d.name}
              </button>
            ))}
          </TabsContent>
          <TabsContent value="motogp" className="grid grid-cols-4 gap-2">
            {MOTOGP_DRIVERS.map(d => (
              <button 
                key={d.id}
                onClick={() => onFrameSelect(d.frame)}
                className="aspect-[3/4] bg-muted rounded-md border-2 border-transparent hover:border-foreground transition-all overflow-hidden text-[10px] flex items-center justify-center font-bold text-center p-1"
              >
                {d.name}
              </button>
            ))}
          </TabsContent>
        </Tabs>
      </Card>

      <Card className="p-4">
        <h3 className="font-bold text-xs mb-3 italic uppercase text-muted-foreground">3. Ambil Foto Slot {activeSlot + 1}</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <input 
              type="file" 
              accept="image/*" 
              onChange={onImageUpload}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <Button variant="outline" className="w-full h-16 flex flex-col gap-1">
              <Upload className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase">Upload</span>
            </Button>
          </div>
          <div className="relative">
            <Button variant="outline" className="w-full h-16 flex flex-col gap-1" onClick={onCameraClick}>
              <Camera className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase">Camera</span>
            </Button>
          </div>
        </div>
        
        <div className="mt-4">
          <label className="text-[10px] font-bold uppercase mb-1 block">Fine Tune (Slot 1 only)</label>
          <Slider 
            value={[scale]} 
            min={0.1} 
            max={3} 
            step={0.1} 
            onValueChange={(vals: any) => onScaleChange(vals[0])} 
          />
        </div>
      </Card>

      <div className="flex flex-col gap-2 mt-auto">
        <Button onClick={onDownload} className="w-full font-bold italic py-5 shadow-md" size="sm">
          <Download className="mr-2 w-4 h-4" /> DOWNLOAD
        </Button>
        <Button onClick={onShare} variant="outline" className="w-full font-bold italic py-5" size="sm">
          <Share2 className="mr-2 w-4 h-4" /> SHARE
        </Button>
      </div>
    </div>
  );
}
