/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, type ChangeEvent } from "react";

const FRAME = "/temp-image/gold-floral-frame-clipart-141014204.png"; // ← your frame
const PHOTO = "/templates/wedding-floral/gallery/1.jpg"; // ← any photo

type Box = { left: number; top: number; width: number; height: number };

export default function PreviewFrame() {
  const [aspect, setAspect] = useState(0.73);
  const [box, setBox] = useState<Box>({ left: 5, top: 5, width: 90, height: 90 });

  const slide = (key: keyof Box) => (e: ChangeEvent<HTMLInputElement>) =>
    setBox({ ...box, [key]: Number(e.target.value) });

  return (
    <main className="mx-auto max-w-md space-y-4 bg-[#f3effa] p-4">
      {/* Checkerboard behind, so you can see through the frame */}
      <div
        className="relative mx-auto w-64 bg-[conic-gradient(#ddd_25%,#fff_0_50%,#ddd_0_75%,#fff_0)] bg-size-[16px_16px]"
        style={{ aspectRatio: aspect }}
      >
        {/* Photo (behind) */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: `${box.left}%`,
            top: `${box.top}%`,
            width: `${box.width}%`,
            height: `${box.height}%`,
          }}
        >
          <img src={PHOTO} alt="" className="h-full w-full object-cover" />
        </div>

        {/* Frame (on top) */}
        <img
          src={FRAME}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full"
          onLoad={(e) =>
            setAspect(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)
          }
        />
      </div>

      {(["left", "top", "width", "height"] as const).map((k) => (
        <label key={k} className="flex items-center gap-3 font-sans text-sm">
          <span className="w-14">{k}</span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={box[k]}
            onChange={slide(k)}
            className="flex-1"
          />
          <span className="w-12 text-right">{box[k].toFixed(1)}</span>
        </label>
      ))}

      <pre className="rounded bg-black/80 p-3 text-xs text-white">
{`aspect: ${aspect.toFixed(4)},
photo: { left: ${box.left}, top: ${box.top}, width: ${box.width}, height: ${box.height} },
art: { left: 0, top: 0, width: 100, height: 100 },`}
      </pre>
    </main>
  );
}