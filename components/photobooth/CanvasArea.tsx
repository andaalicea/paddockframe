"use client";

import { useRef, useEffect } from "react";

interface CanvasAreaProps {
  userImages: (string | null)[];
  frameImage: string | null;
  scale: number;
  position: { x: number; y: number };
  orientation: "portrait" | "landscape";
  activeSlot: number;
}

export function CanvasArea({ userImages, frameImage, scale, position, orientation, activeSlot }: CanvasAreaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dimensions
  const SLOT_W = 320;
  const SLOT_H = 240;
  const CANVAS_W = orientation === "portrait" ? SLOT_W + 40 : (SLOT_W * 2) + 60;
  const CANVAS_H = orientation === "portrait" ? (SLOT_H * 4) + 100 : (SLOT_H * 2) + 80;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background (White)
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const draw = async () => {
      // Precise Slot positions based on frame analysis (percentage-based)
      const slots = [];
      const w = canvas.width;
      const h = canvas.height;

      if (orientation === "portrait") {
        // Standard vertical strip (current logic)
        for (let i = 0; i < 4; i++) {
          slots.push({ 
            x: w * 0.05, 
            y: (h * 0.05) + (i * (h * 0.22)), 
            w: w * 0.9, 
            h: h * 0.2 
          });
        }
      } else {
        // Landscape 2x2 Grid (Based on GDrive frame.png analysis)
        slots.push({ x: w * 0.044, y: h * 0.361, w: w * 0.453, h: h * 0.263 }); // Slot 1
        slots.push({ x: w * 0.509, y: h * 0.361, w: w * 0.453, h: h * 0.263 }); // Slot 2
        slots.push({ x: w * 0.044, y: h * 0.643, w: w * 0.453, h: h * 0.263 }); // Slot 3
        slots.push({ x: w * 0.509, y: h * 0.643, w: w * 0.453, h: h * 0.263 }); // Slot 4
      }

      // Draw each user image in its slot
      for (let i = 0; i < 4; i++) {
        const slot = slots[i];
        const imgUrl = userImages[i];

        // Draw grey placeholder for empty slots
        ctx.fillStyle = "#f3f4f6";
        ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

        if (imgUrl) {
          const img = new Image();
          img.crossOrigin = "anonymous"; // Needed for LH3 images
          img.src = imgUrl;
          await new Promise((resolve) => (img.onload = resolve));
          
          const iw = img.width;
          const ih = img.height;
          const aspect = iw / ih;
          const slotAspect = slot.w / slot.h;

          ctx.save();
          ctx.beginPath();
          ctx.rect(slot.x, slot.y, slot.w, slot.h);
          ctx.clip();

          let dw, dh;
          if (aspect > slotAspect) {
            dh = slot.h * scale;
            dw = dh * aspect;
          } else {
            dw = slot.w * scale;
            dh = dw / aspect;
          }
          
          ctx.drawImage(
            img, 
            slot.x + slot.w / 2 - dw / 2 + (activeSlot === i ? position.x : 0), 
            slot.y + slot.h / 2 - dh / 2 + (activeSlot === i ? position.y : 0), 
            dw, 
            dh
          );
          ctx.restore();
        } else {
          ctx.fillStyle = "#d1d5db";
          ctx.font = "bold 12px Inter";
          ctx.textAlign = "center";
          ctx.fillText(`Slot ${i + 1}`, slot.x + slot.w / 2, slot.y + slot.h / 2);
        }
      }

      // Draw Frame Overlay
      if (frameImage) {
        const frame = new Image();
        frame.crossOrigin = "anonymous";
        frame.src = frameImage;
        await new Promise((resolve) => (frame.onload = resolve));
        ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
      }
    };

    draw();
  }, [userImages, frameImage, scale, position, orientation, activeSlot]);

  return (
    <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col items-center justify-center min-h-[500px] overflow-auto">
      <div className="max-h-[70vh] overflow-auto p-4 bg-muted rounded-lg shadow-inner">
        <canvas 
          ref={canvasRef} 
          width={CANVAS_W} 
          height={CANVAS_H} 
          className="bg-white rounded-sm shadow-lg border border-border mx-auto"
          style={{ 
            maxWidth: '100%', 
            height: 'auto',
            width: orientation === 'portrait' ? 'auto' : '100%'
          }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-4 italic">
        Canvas: {CANVAS_W}x{CANVAS_H} px ({orientation})
      </p>
    </div>
  );
}
