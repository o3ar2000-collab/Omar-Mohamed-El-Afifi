"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw, Sparkles } from "lucide-react";

type ThemeKey = "emerald" | "amber" | "cobalt" | "rose";

const THEMES: Record<
  ThemeKey,
  {
    label: string;
    formula: string;
    liquid: number;
    atom: number;
    bond: number;
    accentHex: string;
    pillClass: string;
  }
> = {
  emerald: {
    label: "زمردي فوسفوري",
    formula: "Cu²⁺ + 2e⁻ → Cu",
    liquid: 0x20bfa9,
    atom: 0x5eead4,
    bond: 0xcbd5e1,
    accentHex: "#20BFA9",
    pillClass: "bg-[#20BFA9] text-[#070E1A]",
  },
  amber: {
    label: "كهرماني ذهبي",
    formula: "Na⁺ (589 nm)",
    liquid: 0xf59e0b,
    atom: 0xfef08a,
    bond: 0xfde68a,
    accentHex: "#F59E0B",
    pillClass: "bg-amber-400 text-[#070E1A]",
  },
  cobalt: {
    label: "كوبالتي أرجواني",
    formula: "[Co(H₂O)₆]²⁺",
    liquid: 0x6366f1,
    atom: 0xe879f9,
    bond: 0xc7d2fe,
    accentHex: "#818CF8",
    pillClass: "bg-indigo-400 text-[#070E1A]",
  },
  rose: {
    label: "وردي المعايرة",
    formula: "H⁺ + OH⁻ ⇄ H₂O",
    liquid: 0xec4899,
    atom: 0xfde047,
    bond: 0xfbcfe8,
    accentHex: "#F43F5E",
    pillClass: "bg-rose-400 text-[#070E1A]",
  },
};

export default function ChemistryLab3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [themeKey, setThemeKey] = useState<ThemeKey>("emerald");
  const [resetTick, setResetTick] = useState(0);
  const [webglError, setWebglError] = useState(false);

  const theme = THEMES[themeKey];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 460;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x070e1a);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.8, 5.6);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // إضاءة
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
      keyLight.position.set(4, 6, 4);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(theme.liquid, 2.2, 12);
      rimLight.position.set(-3, 1.5, 2);
      scene.add(rimLight);

      // مجموعة الدورق
      const labGroup = new THREE.Group();
      scene.add(labGroup);

      // جدار الدورق الزجاجي
      const glassGeo = new THREE.CylinderGeometry(1.28, 1.12, 2.7, 40, 1, true);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        transparent: true,
        opacity: 0.24,
        roughness: 0.1,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      const glass = new THREE.Mesh(glassGeo, glassMat);
      labGroup.add(glass);

      // قاعدة الدورق
      const baseGeo = new THREE.TorusGeometry(1.12, 0.05, 16, 48);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.5,
        roughness: 0.3,
      });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.rotation.x = Math.PI / 2;
      base.position.y = -1.35;
      labGroup.add(base);

      // السائل الداخلي
      const liquidGeo = new THREE.CylinderGeometry(1.18, 1.04, 1.25, 32);
      const liquidMat = new THREE.MeshStandardMaterial({
        color: theme.liquid,
        transparent: true,
        opacity: 0.78,
        roughness: 0.2,
        metalness: 0.1,
      });
      const liquid = new THREE.Mesh(liquidGeo, liquidMat);
      liquid.position.y = -0.68;
      labGroup.add(liquid);

      // الجزيء المتحرك
      const molecule = new THREE.Group();
      molecule.position.y = 0.25;
      labGroup.add(molecule);

      const centerMat = new THREE.MeshStandardMaterial({
        color: theme.atom,
        emissive: theme.liquid,
        emissiveIntensity: 0.45,
        roughness: 0.25,
      });
      const centerAtom = new THREE.Mesh(new THREE.SphereGeometry(0.35, 28, 28), centerMat);
      molecule.add(centerAtom);

      const offsets: [number, number, number][] = [
        [0.95, 0.45, 0.2],
        [-0.95, 0.45, -0.2],
        [0, -0.95, 0.35],
      ];
      const satGeo = new THREE.SphereGeometry(0.2, 20, 20);
      const satMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
      const bondMat = new THREE.MeshStandardMaterial({ color: theme.bond, roughness: 0.4 });

      offsets.forEach(([x, y, z]) => {
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(x, y, z);
        molecule.add(sat);

        const dir = new THREE.Vector3(x, y, z);
        const len = dir.length();
        const mid = dir.clone().multiplyScalar(0.5);
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 12), bondMat);
        bond.position.copy(mid);
        bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        molecule.add(bond);
      });

      // جسيمات / فقاعات
      const count = 80;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 4.5;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 3.6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
      }
      const ptsGeo = new THREE.BufferGeometry();
      ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const ptsMat = new THREE.PointsMaterial({
        color: theme.atom,
        size: 0.07,
        transparent: true,
        opacity: 0.85,
      });
      const points = new THREE.Points(ptsGeo, ptsMat);
      scene.add(points);

      // سحب للتدوير بالماوس أو اللمس
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let rotY = 0;
      let rotX = 0.15;

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
      };
      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        rotY += (e.clientX - prevX) * 0.008;
        rotX = THREE.MathUtils.clamp(rotX + (e.clientY - prevY) * 0.006, -0.7, 0.9);
        prevX = e.clientX;
        prevY = e.clientY;
      };
      const onPointerUp = () => {
        isDragging = false;
      };
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        camera.position.z = THREE.MathUtils.clamp(camera.position.z + e.deltaY * 0.004, 3.2, 9.5);
      };

      const dom = renderer.domElement;
      dom.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      dom.addEventListener("wheel", onWheel, { passive: false });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 800;
        const h = container.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        if (!isDragging) rotY += 0.004;

        labGroup.rotation.y = rotY;
        labGroup.rotation.x = rotX;
        liquid.position.y = -0.68 + Math.sin(t * 2.2) * 0.05;
        molecule.rotation.y = t * 0.8;
        molecule.rotation.x = Math.sin(t * 0.6) * 0.25;
        points.rotation.y = -t * 0.08;

        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };
      frameId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(frameId);
        dom.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        dom.removeEventListener("wheel", onWheel);
        window.removeEventListener("resize", onResize);
        renderer?.dispose();
      };
    } catch {
      setWebglError(true);
    }
  }, [themeKey, resetTick, theme.atom, theme.bond, theme.liquid]);

  return (
    <div
      dir="rtl"
      className="overflow-hidden rounded-3xl border border-white/15 bg-[#070E1A] text-white shadow-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: theme.accentHex }}
          />
          <span className="text-sm font-extrabold">{theme.label}</span>
          <code className="rounded-md bg-white/10 px-2 py-0.5 text-xs">
            {theme.formula}
          </code>
        </div>

        <button
          type="button"
          onClick={() => {
            setWebglError(false);
            setResetTick((n) => n + 1);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
        >
          <RotateCcw size={13} /> إعادة ضبط
        </button>
      </div>

      <div className="relative h-[440px] w-full">
        {webglError ? (
          <div className="flex h-full items-center justify-center text-sm text-amber-300">
            تعذّر تشغيل WebGL في هذا المتصفح.
          </div>
        ) : (
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        )}

        <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs text-slate-200 backdrop-blur">
          <Sparkles size={13} style={{ color: theme.accentHex }} />
          اسحب للتدوير • عجلة الماوس للتقريب
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-white/10 px-5 py-3.5">
        {(Object.keys(THEMES) as ThemeKey[]).map((key) => {
          const item = THEMES[key];
          const active = key === themeKey;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setThemeKey(key)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                active
                  ? item.pillClass
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}