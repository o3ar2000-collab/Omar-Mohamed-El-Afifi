"use client";

import { useState } from "react";
import { Flame, FlaskConical, BookmarkCheck, Play, Pause } from "lucide-react";

export interface LabParams {
  ph: number;
  temperature: number;
  running: boolean;
  preset: "acid_base" | "redox" | "flame";
}

const PRESETS: Record<
  LabParams["preset"],
  { title: string; equation: string; ph: number; temp: number; note: string }
> = {
  acid_base: {
    title: "معايرة فينولفثالين",
    equation: "H⁺ + OH⁻ ⇄ H₂O",
    ph: 8.6,
    temp: 25,
    note: "يتحول المؤشر للوردي الواضح فوق pH 8.2.",
  },
  redox: {
    title: "اختزال أيونات النحاس",
    equation: "Cu²⁺ + 2e⁻ → Cu",
    ph: 5.4,
    temp: 45,
    note: "رفع الحرارة يزيد حركة الأيونات والترسيب.",
  },
  flame: {
    title: "انبعاث الصوديوم الطيفي",
    equation: "Na* → Na + hν (589 nm)",
    ph: 7.0,
    temp: 120,
    note: "إثارة إلكترونية تُنتج توهجًا كهرمانيًا مميزًا.",
  },
};

export default function LabControlBar({
  onChange,
  onSaveAttempt,
}: {
  onChange?: (params: LabParams) => void;
  onSaveAttempt?: (params: LabParams) => void;
}) {
  const [params, setParams] = useState<LabParams>({
    ph: 8.6,
    temperature: 25,
    running: true,
    preset: "acid_base",
  });

  const update = (patch: Partial<LabParams>) => {
    const next = { ...params, ...patch };
    setParams(next);
    onChange?.(next);
  };

  const applyPreset = (preset: LabParams["preset"]) => {
    const p = PRESETS[preset];
    update({ preset, ph: p.ph, temperature: p.temp });
  };

  const activePreset = PRESETS[params.preset];

  return (
    <div
      dir="rtl"
      className="mb-4 rounded-2xl border border-white/15 bg-[#091322]/90 p-4 text-white backdrop-blur"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(PRESETS) as LabParams["preset"][]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                params.preset === key
                  ? "bg-[#20BFA9] text-[#070E1A]"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {PRESETS[key].title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <code className="rounded-lg bg-black/40 px-2.5 py-1 font-mono text-xs text-emerald-300">
            {activePreset.equation}
          </code>
          <button
            type="button"
            onClick={() => update({ running: !params.running })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
          >
            {params.running ? <Pause size={13} /> : <Play size={13} />}
            {params.running ? "إيقاف" : "تشغيل"}
          </button>
          <button
            type="button"
            onClick={() => onSaveAttempt?.(params)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-bold text-[#070E1A] hover:bg-amber-300"
          >
            <BookmarkCheck size={13} /> حفظ التجربة
          </button>
        </div>
      </div>

      <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs">
          <span className="mb-1.5 flex items-center justify-between text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <FlaskConical size={14} className="text-[#20BFA9]" /> الأس الهيدروجيني (pH)
            </span>
            <span className="font-mono text-white">{params.ph.toFixed(1)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={14}
            step={0.1}
            value={params.ph}
            onChange={(e) => update({ ph: parseFloat(e.target.value) })}
            className="w-full accent-[#20BFA9]"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1.5 flex items-center justify-between text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <Flame size={14} className="text-amber-400" /> درجة الحرارة (°C)
            </span>
            <span className="font-mono text-white">{params.temperature}°C</span>
          </span>
          <input
            type="range"
            min={5}
            max={180}
            step={5}
            value={params.temperature}
            onChange={(e) => update({ temperature: parseInt(e.target.value, 10) })}
            className="w-full accent-amber-400"
          />
        </label>
      </div>

      <p className="mt-3 text-xs text-slate-400">{activePreset.note}</p>
    </div>
  );
}