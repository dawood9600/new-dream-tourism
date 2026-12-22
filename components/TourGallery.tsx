"use client";

import React, { useState } from "react";
import Image from "next/image";

export function TourGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const list = images?.length ? images : ["/images/camel-sunset.jpg"];
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-sand-100 shadow-card">
        <Image
          src={list[selected]}
          alt={`${title} photo ${selected + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-all duration-300"
        />
      </div>

      {list.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {list.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setSelected(idx)}
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl border-2 transition ${
                selected === idx
                  ? "border-amberx shadow-sm"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                fill
                sizes="180px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
