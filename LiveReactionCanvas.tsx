"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { LabParams } from "./LabControlBar";

type Mode = "titration" | "glow" | "effervescence";

function presetToMode(preset?: LabParams["preset"]): Mode {
  if (preset === "flame") return "glow";
  if (preset === "redox") return "effervescence";
  return "titration";
}

export default function LiveReactionCanvas({ params }: { params?: LabParams }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<Mode>(() => presetToMode(params?.preset));
  const [localRunning, setLocalRunning] = useState(true);
  const [resetTick, setResetTick] = useState(0);
  const [progress, setProgress] = useState(0);

  // مزامنة الوضع مع الاختيار القادم من LabControlBar
  useEffect(() => {
    if (params?.preset) {
      setMode(presetToMode(params.preset));
    }
  }, [params?.preset]);

  const effectiveRunning = (params?.running ?? true) && localRunning;
  const ph = params?.ph ?? 8.6;
  const temperature = params?.temperature ?? 25;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let t = 0;
    let lastReportedProgress = -1;

    // سرعة التفاعل مرتبطة بالحرارة (مع حد أدنى وأقصى آمنين)
    const tempFactor = Math.min(2.6, Math.max(0.45, temperature / 45));

    const bubbles = Array.from({ length: 28 }, (_, i) => ({
      x: 0.25 + (i % 7) * 0.08,
      y: 0.85,
      r: 2 + (i % 4) * 1.6,
      speed: 0.002 + (i % 5) * 0.0007,
      phase: i * 0.6,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "#091322";
      ctx.fillRect(0, 0, w, h);

      // إضاءة خلفية بهوية المنصة
      const grad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        20,
        w * 0.5,
        h * 0.5,
        w * 0.55
      );
      grad.addColorStop(0, "rgba(32, 191, 169, 0.22)");
      grad.addColorStop(0.55, "rgba(20, 36, 62, 0.4)");
      grad.addColorStop(1, "rgba(9, 19, 34, 1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (effectiveRunning) {
        t += 0.025 * tempFactor;
        const p = Math.min(100, Math.round(((Math.sin(t * 0.45) + 1) / 2) * 100));
        if (p !== lastReportedProgress) {
          lastReportedProgress = p;
          setProgress(p);
        }
      }

      // سحاحة / قطارة علوية
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.fillRect(w * 0.48, 28, w * 0.04, h * 0.22);

      // قطرات متساقطة
      const dropY = h * 0.26 + ((t * 95) % (h * 0.28));
      ctx.beginPath();
      ctx.arc(w * 0.5, dropY, 6, 0, Math.PI * 2);
      ctx.fillStyle = mode === "glow" ? "#D9AE63" : "#20BFA9";
      ctx.fill();

      // جسم الدورق المخروطي
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.43, h * 0.52);
      ctx.lineTo(w * 0.57, h * 0.52);
      ctx.lineTo(w * 0.74, h * 0.86);
      ctx.quadraticCurveTo(w * 0.76, h * 0.92, w * 0.7, h * 0.92);
      ctx.lineTo(w * 0.3, h * 0.92);
      ctx.quadraticCurveTo(w * 0.24, h * 0.92, w * 0.26, h * 0.86);
      ctx.closePath();
      ctx.clip();

      // لون السائل وتغيّره حسب الوضع وقيمة pH
      const mix = (Math.sin(t * 0.5) + 1) / 2;
      const liquidColor =
        mode === "titration"
          ? ph >= 8.2
            ? "#E11D74"
            : "#20BFA9"
          : mode === "glow"
            ? "#D9AE63"
            : "#38BDF8";

      ctx.fillStyle = liquidColor;
      const liquidTop = h * (0.72 - mix * 0.07);
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 16) {
        const wave = Math.sin(x * 0.03 + t * 3) * 5;
        ctx.lineTo(x, liquidTop + wave);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // فقاعات التفاعل
      for (const b of bubbles) {
        const by = h * 0.9 - (((t * b.speed * 180 + b.phase) % 0.32) * h);
        const bx = w * b.x + Math.sin(t * 2 + b.phase) * 10;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.fill();
      }

      ctx.restore();

      // إطار الدورق
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.43, h * 0.52);
      ctx.lineTo(w * 0.57, h * 0.52);
      ctx.lineTo(w * 0.74, h * 0.86);
      ctx.quadraticCurveTo(w * 0.76, h * 0.92, w * 0.7, h * 0.92);
      ctx.lineTo(w * 0.3, h * 0.92);
      ctx.quadraticCurveTo(w * 0.24, h * 0.92, w * 0.26, h * 0.86);
      ctx.closePath();
      ctx.stroke();

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [mode, effectiveRunning, ph, temperature, resetTick]);

  return (
    <div
      dir="rtl"
      className="overflow-hidden rounded-3xl border border-white/15 bg-[#091322] text-white shadow-2xl"
    >
      <div className="relative aspect-video w-full">
        <canvas
          ref={canvasRef}
          width={960}
          height={540}
          className="h-full w-full"
        />
        <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1 text-xs font-bold text-[#20BFA9] backdrop-blur">
          <span>محاكاة فورية • {progress}%</span>
          <span className="text-slate-300">pH {ph.toFixed(1)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["titration", "معايرة ولون"],
              ["glow", "توهج ذهبي"],
              ["effervescence", "فوران غازي"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                mode === id
                  ? "bg-[#20BFA9] text-[#0F1D33]"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocalRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
          >
            {effectiveRunning ? <Pause size={14} /> : <Play size={14} />}
            {effectiveRunning ? "إيقاف" : "تشغيل"}
          </button>
          <button
            type="button"
            onClick={() => {
              setProgress(0);
              setResetTick((n) => n + 1);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
          >
            <RotateCcw size={14} /> إعادة
          </button>
        </div>
      </div>
    </div>
  );
}