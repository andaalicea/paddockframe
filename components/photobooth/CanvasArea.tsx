"use client";

import { useRef, useEffect } from "react";

interface CanvasAreaProps {
  userImages: (string | null)[];
  frameImage: string | null;
  scale: number;
  position: { x: number; y: number };
  orientation: "portrait" | "landscape";
}

export function CanvasArea({ userImages, frameImage, scale, position, orientation }: CanvasAreaProps) {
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
    
    // Background (White border style)
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const draw = async () => {
      // Slot positions
      const slots = [];
      if (orientation === "portrait") {
        for (let i = 0; i < 4; i++) {
          slots.push({ x: 20, y: 20 + (i * (SLOT_H + 10)) });
        }
      } else {
        slots.push({ x: 20, y: 20 });
        slots.push({ x: SLOT_W + 40, y: 20 });
        slots.push({ x: 20, y: SLOT_H + 40 });
        slots.push({ x: SLOT_W + 40, y: SLOT_H + 40 });
      }

      // Draw each user image in its slot
      for (let i = 0; i < 4; i++) {
        const slot = slots[i];
        const imgUrl = userImages[i];

        // Draw grey placeholder for empty slots
        ctx.fillStyle = "#f3f4f6";
        ctx.fillRect(slot.x, slot.y, SLOT_W, SLOT_H);

        if (imgUrl) {
          const img = new Image();
          img.src = imgUrl;
          await new Promise((resolve) => (img.onload = resolve));
          
          const iw = img.width;
          const ih = img.height;
          const aspect = iw / ih;
          const slotAspect = SLOT_W / SLOT_H;

          // Clip to slot
          ctx.save();
          ctx.beginPath();
          ctx.rect(slot.x, slot.y, SLOT_W, SLOT_H);
          ctx.clip();

          // Calculate drawing dimensions based on scale
          // Standard "Photoism" fit: cover the slot
          let dw, dh;
          if (aspect > slotAspect) {
            dh = SLOT_H * scale;
            dw = dh * aspect;
          } else {
            dw = SLOT_W * scale;
            dh = dw / aspect;
          }
          
          ctx.drawImage(
            img, 
            slot.x + SLOT_W / 2 - dw / 2 + (i === 0 ? position.x : 0), // Only apply fine-tuning to first/current slot for now? 
            slot.y + SLOT_H / 2 - dh / 2 + (i === 0 ? position.y : 0), 
            dw, 
            dh
          );
          ctx.restore();
        } else {
          ctx.fillStyle = "#d1d5db";
          ctx.font = "bold 12px Inter";
          ctx.textAlign = "center";
          ctx.fillText(`Slot ${i + 1}`, slot.x + SLOT_W / 2, slot.y + SLOT_H / 2);
        }
      }

      // Draw Frame Overlay (if any)
      if (frameImage) {
        const frame = new Image();
        frame.src = frameImage;
        await new Promise((resolve) => (frame.onload = resolve));
        ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
      }
    };

    draw();
  }, [userImages, frameImage, scale, position, orientation]);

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
