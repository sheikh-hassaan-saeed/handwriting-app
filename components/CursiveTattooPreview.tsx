"use client";

import React, { useState } from "react";

/** Script fonts already loaded site-wide (see app/layout.tsx), with their Google Fonts licence. */
export const TATTOO_FONTS = [
  { family: "Great Vibes", licence: "SIL Open Font License" },
  { family: "Pinyon Script", licence: "SIL Open Font License" },
  { family: "Allura", licence: "SIL Open Font License" },
  { family: "Alex Brush", licence: "SIL Open Font License" },
  { family: "Sacramento", licence: "SIL Open Font License" },
  { family: "Playball", licence: "SIL Open Font License" },
  { family: "Dancing Script", licence: "SIL Open Font License" },
  { family: "Homemade Apple", licence: "Apache License 2.0" },
];

export default function CursiveTattooPreview() {
  const [text, setText] = useState("Olivia");
  const [dark, setDark] = useState(true);
  const shown = text.trim() || "Olivia";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-5">
        <div className="flex-1">
          <label htmlFor="tattoo-text" className="block text-sm font-semibold text-gray-700 mb-1">
            Name or short phrase
          </label>
          <input
            id="tattoo-text"
            type="text"
            maxLength={30}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-2.5 border border-gray-300 rounded-lg text-base focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="Type a name"
          />
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} className="w-4 h-4" />
          Black ink on skin tone
        </label>
      </div>

      <div className="grid gap-3">
        {TATTOO_FONTS.map((f) => (
          <div
            key={f.family}
            className="rounded-xl border border-gray-100 px-4 py-3"
            style={{ background: dark ? "#f3e3d3" : "#ffffff" }}
          >
            <div className="flex items-baseline justify-between gap-3 mb-1">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-500">{f.family}</span>
              <span className="text-[11px] text-gray-400">{f.licence}</span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1 overflow-hidden">
              <span
                style={{ fontFamily: `'${f.family}', cursive`, fontSize: "44px", lineHeight: 1.3, color: "#111827" }}
                className="break-all"
              >
                {shown}
              </span>
              <span
                style={{ fontFamily: `'${f.family}', cursive`, fontSize: "15px", color: "#111827" }}
                title="Small size: check whether the loops stay open"
              >
                {shown}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-4 leading-relaxed">
        Each row shows the text large and small. The small version is a quick check for loops and joins that close up
        when letters are tiny; it is not an exact tattoo size, because screen sizes vary. Print your choice at real size
        before deciding.
      </p>
    </div>
  );
}
