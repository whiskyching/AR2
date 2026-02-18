'use client';

import { useRef, useEffect, useCallback } from 'react';
import type { DesignElement } from '@/lib/types';

interface DesignCanvasProps {
  design: DesignElement[];
  productColor: string;
  width: number;
  height: number;
  embroideryArea: { x: number; y: number; width: number; height: number };
  onDesignChange?: (design: DesignElement[]) => void;
  readOnly?: boolean;
}

export function DesignCanvas({
  design,
  productColor,
  width,
  height,
  embroideryArea,
  readOnly = false,
}: DesignCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const areaX = embroideryArea.x * width;
    const areaY = embroideryArea.y * height;
    const areaW = embroideryArea.width * width;
    const areaH = embroideryArea.height * height;

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(areaX, areaY, areaW, areaH);
    ctx.setLineDash([]);

    design.forEach((el) => {
      const elX = areaX + el.x * areaW;
      const elY = areaY + el.y * areaH;
      const elW = el.width * areaW;
      const elH = el.height * areaH;

      if (el.type === 'text') {
        ctx.save();
        ctx.translate(elX + elW / 2, elY + elH / 2);
        ctx.rotate((el.rotation * Math.PI) / 180);
        ctx.translate(-(elX + elW / 2), -(elY + elH / 2));
        ctx.fillStyle = el.color || '#1a1a1a';
        ctx.font = `${el.fontSize || 24}px "Noto Sans TC", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.content, elX + elW / 2, elY + elH / 2, elW);
        ctx.restore();
      } else if (el.type === 'image' && el.content) {
        // Images are drawn after they load (see below)
      }
    });

    const imageElements = design.filter((el) => el.type === 'image' && el.content);
    if (imageElements.length > 0) {
      const loadedImages = new Map<string, HTMLImageElement>();
      let loaded = 0;
      const tryRedraw = () => {
        loaded++;
        if (loaded === imageElements.length) {
          design.forEach((el) => {
            if (el.type === 'image' && el.content) {
              const img = loadedImages.get(el.content);
              if (img) {
                const areaX = embroideryArea.x * width;
                const areaY = embroideryArea.y * height;
                const areaW = embroideryArea.width * width;
                const areaH = embroideryArea.height * height;
                const elX = areaX + el.x * areaW;
                const elY = areaY + el.y * areaH;
                const elW = el.width * areaW;
                const elH = el.height * areaH;
                ctx.save();
                ctx.translate(elX + elW / 2, elY + elH / 2);
                ctx.rotate((el.rotation * Math.PI) / 180);
                ctx.translate(-(elX + elW / 2), -(elY + elH / 2));
                ctx.drawImage(img, elX, elY, elW, elH);
                ctx.restore();
              }
            }
          });
        }
      };
      imageElements.forEach((el) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          loadedImages.set(el.content, img);
          tryRedraw();
        };
        img.src = el.content;
      });
    }
  }, [design, width, height, embroideryArea]);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div className="relative" style={{ width, height }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="rounded-lg border border-stone-200 bg-white shadow-inner"
        style={{ backgroundColor: productColor }}
      />
    </div>
  );
}
