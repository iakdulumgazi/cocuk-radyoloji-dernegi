"use client";

import { useState } from "react";
import type { GalleryPhoto } from "@/lib/events";

type Props = {
  photos: GalleryPhoto[];
  altBase: string;
  title: string;
  more: string; // "Devamı…"
  less: string; // "Daha az göster"
  initial?: number; // başlangıçta görünen fotoğraf sayısı
};

// Fotoğraf galerisi: ilk birkaç fotoğraf görünür, kalanı "Devamı…" ile açılır.
export default function PhotoGallery({ photos, altBase, title, more, less, initial = 4 }: Props) {
  const [open, setOpen] = useState(false);
  const shown = open ? photos : photos.slice(0, initial);
  const hidden = photos.length - initial;

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-600 mb-3">
        {title} <span className="text-slate-400 font-normal">({photos.length})</span>
      </h3>
      <div className={`${open ? "columns-2 sm:columns-3 lg:columns-4" : "columns-2 lg:columns-4"} gap-3`}>
        {shown.map((p, i) => (
          <a
            key={p.src}
            href={p.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block mb-3 break-inside-avoid overflow-hidden rounded-lg bg-slate-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.thumb}
              width={p.w}
              height={p.h}
              loading="lazy"
              alt={`${altBase} ${i + 1}`}
              className="w-full h-auto hover:scale-105 transition-transform duration-300"
            />
          </a>
        ))}
      </div>
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-1 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          {open ? `${less} ▲` : `${more} (+${hidden}) ▼`}
        </button>
      )}
    </div>
  );
}
