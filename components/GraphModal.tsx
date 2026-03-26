"use client";
import React, { useState, useRef, useEffect, useCallback } from 'react';

const PRESETS = [
  { label: 'sin(x)', expr: 'sin(x)' },
  { label: 'cos(x)', expr: 'cos(x)' },
  { label: 'tan(x)', expr: 'tan(x)' },
  { label: 'x²', expr: 'x^2' },
  { label: 'x³', expr: 'x^3' },
  { label: '√x', expr: 'sqrt(x)' },
  { label: 'log(x)', expr: 'log(x)' },
  { label: 'ln(x)', expr: 'ln(x)' },
  { label: '1/x', expr: '1/x' },
];

function evalExpr(expr: string, x: number): number | null {
  try {
    const prepared = expr
      .replace(/\^/g, '**')
      .replace(/sin/g, 'Math.sin')
      .replace(/cos/g, 'Math.cos')
      .replace(/tan/g, 'Math.tan')
      .replace(/sqrt/g, 'Math.sqrt')
      .replace(/abs/g, 'Math.abs')
      .replace(/log/g, 'Math.log10')
      .replace(/ln/g, 'Math.log')
      .replace(/pi/g, 'Math.PI')
      .replace(/e(?![a-zA-Z])/g, 'Math.E');
    const result = Function('x', `"use strict"; return (${prepared})`)(x);
    if (typeof result !== 'number' || !isFinite(result)) return null;
    return result;
  } catch {
    return null;
  }
}

export default function GraphModal({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [expr, setExpr] = useState('sin(x)');
  const [zoom, setZoom] = useState(1);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);

    const w = rect.width;
    const h = rect.height;
    const rangeX = 10 * zoom;
    const rangeY = rangeX * (h / w);

    // Background
    ctx.fillStyle = '#1a0a0a';
    ctx.fillRect(0, 0, w, h);

    const toScreenX = (x: number) => (x / rangeX + 0.5) * w;
    const toScreenY = (y: number) => (0.5 - y / rangeY) * h;

    // Grid
    ctx.strokeStyle = '#3a1a1a';
    ctx.lineWidth = 0.5;
    const gridStep = zoom <= 0.5 ? 0.5 : zoom <= 2 ? 1 : zoom <= 5 ? 2 : 5;
    for (let gx = Math.ceil(-rangeX / 2 / gridStep) * gridStep; gx <= rangeX / 2; gx += gridStep) {
      const sx = toScreenX(gx);
      ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, h); ctx.stroke();
    }
    for (let gy = Math.ceil(-rangeY / 2 / gridStep) * gridStep; gy <= rangeY / 2; gy += gridStep) {
      const sy = toScreenY(gy);
      ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(w, sy); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 1.5;
    const ox = toScreenX(0), oy = toScreenY(0);
    ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();

    // Axis labels
    ctx.fillStyle = '#888';
    ctx.font = '11px Arial';
    ctx.textAlign = 'center';
    for (let gx = Math.ceil(-rangeX / 2 / gridStep) * gridStep; gx <= rangeX / 2; gx += gridStep) {
      if (Math.abs(gx) < 0.001) continue;
      const sx = toScreenX(gx);
      ctx.fillText(Number(gx.toFixed(2)).toString(), sx, oy + 14);
    }
    ctx.textAlign = 'right';
    for (let gy = Math.ceil(-rangeY / 2 / gridStep) * gridStep; gy <= rangeY / 2; gy += gridStep) {
      if (Math.abs(gy) < 0.001) continue;
      const sy = toScreenY(gy);
      ctx.fillText(Number(gy.toFixed(2)).toString(), ox - 6, sy + 4);
    }

    // Plot
    ctx.strokeStyle = '#ff6644';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let drawing = false;
    const steps = Math.floor(w * 2);
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps - 0.5) * rangeX;
      const y = evalExpr(expr, x);
      if (y === null || Math.abs(y) > rangeY * 2) {
        drawing = false;
        continue;
      }
      const sx = toScreenX(x);
      const sy = toScreenY(y);
      if (!drawing) { ctx.moveTo(sx, sy); drawing = true; }
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Function label
    ctx.fillStyle = '#ff6644';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`f(x) = ${expr}`, 12, 22);
  }, [expr, zoom]);

  useEffect(() => {
    draw();
  }, [draw]);

  useEffect(() => {
    const handleResize = () => draw();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [draw]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-red-950 rounded-3xl shadow-2xl flex flex-col w-full max-w-3xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 gap-3">
          <h2 className="text-red-300 text-lg font-semibold shrink-0">Graphique</h2>
          <input
            type="text"
            value={expr}
            onChange={e => setExpr(e.target.value)}
            placeholder="ex: sin(x), x^2, log(x)"
            className="flex-1 bg-black/40 text-white rounded-xl px-4 py-2 text-base outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button onClick={onClose} className="text-red-300 hover:text-white text-2xl px-2">✕</button>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {PRESETS.map(p => (
            <button
              key={p.expr}
              onClick={() => setExpr(p.expr)}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                expr === p.expr
                  ? 'bg-orange-500 text-white'
                  : 'bg-red-800 text-red-200 hover:bg-red-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Canvas */}
        <div className="flex-1 min-h-0 px-4">
          <canvas
            ref={canvasRef}
            className="w-full rounded-2xl"
            style={{ height: '400px' }}
          />
        </div>

        {/* Zoom controls */}
        <div className="flex items-center justify-center gap-4 p-4">
          <button
            onClick={() => setZoom(z => Math.max(0.25, z / 1.5))}
            className="bg-red-800 text-white w-10 h-10 rounded-full text-xl hover:bg-red-700 active:scale-95"
          >+</button>
          <span className="text-red-300 text-sm w-20 text-center">
            ×{(1 / zoom).toFixed(1)}
          </span>
          <button
            onClick={() => setZoom(z => Math.min(20, z * 1.5))}
            className="bg-red-800 text-white w-10 h-10 rounded-full text-xl hover:bg-red-700 active:scale-95"
          >−</button>
          <button
            onClick={() => setZoom(1)}
            className="bg-red-800 text-red-200 px-4 h-10 rounded-full text-sm hover:bg-red-700 active:scale-95"
          >Reset</button>
        </div>
      </div>
    </div>
  );
}
