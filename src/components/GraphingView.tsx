import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ZoomIn, ZoomOut, RefreshCw, Play } from 'lucide-react';

export const GraphingView: React.FC = () => {
  const [formula, setFormula] = useState<string>('sin(x)');
  const [activeFormula, setActiveFormula] = useState<string>('sin(x)');
  const [zoom, setZoom] = useState<number>(30); // pixels per unit
  const [mouseCoord, setMouseCoord] = useState<{ x: number; y: number } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const presets = [
    { label: 'sin(x)', expr: 'sin(x)' },
    { label: 'x²', expr: 'x^2 - 4' },
    { label: 'cos(x) * x', expr: 'cos(x) * x' },
    { label: '2x + 1', expr: '2*x + 1' },
    { label: '|x|', expr: 'abs(x)' },
    { label: '1/x', expr: '1/x' },
  ];

  // Safely evaluate f(x)
  const evaluateFunction = useCallback((expr: string, x: number): number => {
    try {
      // Replace Math functions and expressions safely
      let cleaned = expr
        .replace(/sin/g, 'Math.sin')
        .replace(/cos/g, 'Math.cos')
        .replace(/tan/g, 'Math.tan')
        .replace(/abs/g, 'Math.abs')
        .replace(/sqrt/g, 'Math.sqrt')
        .replace(/log/g, 'Math.log10')
        .replace(/ln/g, 'Math.log')
        .replace(/pi/gi, 'Math.PI')
        .replace(/e/gi, 'Math.E')
        .replace(/\^/g, '**');

      // Handle cases like 2x -> 2*x
      cleaned = cleaned.replace(/(\d)\s*([a-zA-Z])/g, '$1*$2');

      const fn = new Function('x', `return ${cleaned};`);
      const val = fn(x);
      return typeof val === 'number' && !isNaN(val) ? val : NaN;
    } catch {
      return NaN;
    }
  }, []);

  const drawGraph = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    // Clear background
    ctx.fillStyle = '#0e0e10';
    ctx.fillRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = '#2a2a2c';
    ctx.lineWidth = 1;

    // Draw vertical grid lines
    const step = zoom;
    for (let x = centerX % step; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Draw horizontal grid lines
    for (let y = centerY % step; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw Main Axes (X and Y)
    ctx.strokeStyle = '#8b90a0';
    ctx.lineWidth = 2;

    // X axis
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Y axis
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Axis Labels and numbers
    ctx.fillStyle = '#8b90a0';
    ctx.font = '10px "JetBrains Mono", monospace';

    // Numbers along X axis
    for (let x = centerX + step; x < width; x += step) {
      const val = Math.round((x - centerX) / zoom);
      ctx.fillText(`${val}`, x - 3, centerY + 14);
    }
    for (let x = centerX - step; x > 0; x -= step) {
      const val = Math.round((x - centerX) / zoom);
      ctx.fillText(`${val}`, x - 6, centerY + 14);
    }

    // Numbers along Y axis
    for (let y = centerY - step; y > 0; y -= step) {
      const val = Math.round((centerY - y) / zoom);
      ctx.fillText(`${val}`, centerX + 6, y + 3);
    }
    for (let y = centerY + step; y < height; y += step) {
      const val = Math.round((centerY - y) / zoom);
      ctx.fillText(`${val}`, centerX + 6, y + 3);
    }

    // Plot Function Curve
    ctx.strokeStyle = '#4b8eff';
    ctx.lineWidth = 3;
    ctx.beginPath();

    let isDrawing = false;
    let validPointCount = 0;

    for (let px = 0; px <= width; px += 2) {
      const xVal = (px - centerX) / zoom;
      const yVal = evaluateFunction(activeFormula, xVal);

      if (isNaN(yVal) || !isFinite(yVal)) {
        isDrawing = false;
        continue;
      }

      const py = centerY - yVal * zoom;

      // Clip bounds
      if (py < -1000 || py > height + 1000) {
        isDrawing = false;
        continue;
      }

      if (!isDrawing) {
        ctx.moveTo(px, py);
        isDrawing = true;
      } else {
        ctx.lineTo(px, py);
      }
      validPointCount++;
    }

    ctx.stroke();

    if (validPointCount === 0) {
      setErrorMsg('Fórmula inválida ou fora dos limites');
    } else {
      setErrorMsg(null);
    }
  }, [zoom, activeFormula, evaluateFunction]);

  useEffect(() => {
    drawGraph();
  }, [drawGraph]);

  const handlePlot = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (formula.trim()) {
      setActiveFormula(formula.trim());
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    const xVal = parseFloat(((px - centerX) / zoom).toFixed(2));
    const yVal = parseFloat(((centerY - py) / zoom).toFixed(2));

    setMouseCoord({ x: xVal, y: yVal });
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {/* Formula Input Form */}
      <form onSubmit={handlePlot} className="flex gap-2 w-full">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-[#adc6ff] text-[14px] font-bold">
            f(x) =
          </span>
          <input
            type="text"
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            placeholder="ex: sin(x), x^2 - 4"
            className="w-full bg-[#0a0a0c] border-2 border-[#8b90a0] pl-16 pr-3 py-2 text-[#d8e2ff] font-mono text-[14px] focus:outline-none focus:border-[#4b8eff]"
          />
        </div>
        <button
          type="submit"
          className="calc-btn-base bg-[#4b8eff] text-[#001a41] px-4 font-mono font-bold text-[14px] flex items-center gap-1.5 shrink-0"
        >
          <Play className="w-4 h-4 fill-current" /> Plotar
        </button>
      </form>

      {/* Preset Quick Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[11px] font-mono text-[#8b90a0] uppercase shrink-0">
          Exemplos:
        </span>
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => {
              setFormula(preset.expr);
              setActiveFormula(preset.expr);
            }}
            className="text-[11px] font-mono bg-[#2a2a2c] hover:bg-[#353437] border border-[#8b90a0] text-[#c1c6d7] px-2 py-1 shrink-0 transition-colors"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Canvas Plotter Container */}
      <div className="relative w-full bg-[#0e0e10] border-4 border-[#8b90a0] display-shadow flex flex-col items-center justify-center p-2">
        <canvas
          ref={canvasRef}
          width={380}
          height={280}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setMouseCoord(null)}
          className="w-full h-[280px] bg-[#0e0e10] cursor-crosshair"
        />

        {/* Zoom Controls Overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5 bg-[#1b1b1d]/90 p-1 border border-[#8b90a0]">
          <button
            onClick={() => setZoom((z) => Math.min(z + 10, 100))}
            className="p-1.5 text-[#c1c6d7] hover:text-white hover:bg-[#353437] transition-colors"
            title="Aumentar Zoom"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z - 10, 10))}
            className="p-1.5 text-[#c1c6d7] hover:text-white hover:bg-[#353437] transition-colors"
            title="Diminuir Zoom"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(30)}
            className="p-1.5 text-[#c1c6d7] hover:text-white hover:bg-[#353437] transition-colors"
            title="Resetar Zoom"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Cursor Coordinate Tracker */}
        {mouseCoord && (
          <div className="absolute bottom-4 left-4 bg-[#1b1b1d]/90 border border-[#8b90a0] px-2 py-1 font-mono text-[11px] text-[#adc6ff]">
            X: {mouseCoord.x} | Y: {mouseCoord.y}
          </div>
        )}

        {/* Error message badge */}
        {errorMsg && (
          <div className="absolute bottom-4 right-4 bg-[#93000a] text-[#ffdad6] border border-[#ffb4ab] px-2 py-1 font-mono text-[11px]">
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  );
};
