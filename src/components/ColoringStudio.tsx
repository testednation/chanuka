import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  PaintBucket,
  Pencil,
  Eraser,
  Undo2,
  RotateCcw,
  Printer,
  Download,
} from 'lucide-react';
import {
  COLORING_WORKSHEETS,
  ColoringWorksheetArtwork,
} from './ColoringWorksheetsArt';
import { useLanguage } from '../i18n/LanguageContext';
import { ShareModuleButton } from './ShareModuleButton';

interface PaletteColor {
  name: string;
  hex: string;
}

const CRAYON_PALETTE: PaletteColor[] = [
  { name: 'Royal Chanukah Blue', hex: '#1D4ED8' },
  { name: 'Sky Blue', hex: '#60A5FA' },
  { name: 'Menorah Gold', hex: '#EAB308' },
  { name: 'Candle Amber', hex: '#F97316' },
  { name: 'Flame Red', hex: '#DC2626' },
  { name: 'Jelly Crimson', hex: '#E11D48' },
  { name: 'Olive Green', hex: '#65A30D' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Royal Purple', hex: '#7C3AED' },
  { name: 'Lavender', hex: '#C084FC' },
  { name: 'Warm Honey', hex: '#FDE047' },
  { name: 'Latke Tan', hex: '#D97706' },
  { name: 'Wood Brown', hex: '#854D0E' },
  { name: 'Midnight Navy', hex: '#1E293B' },
  { name: 'Silver Mist', hex: '#CBD5E1' },
  { name: 'Paper White', hex: '#FFFFFF' },
];

type ToolMode = 'fill' | 'crayon' | 'eraser';

interface FreehandStroke {
  points: { x: number; y: number }[];
  color: string;
  size: number;
  isEraser: boolean;
}

const STORAGE_COLORING_FILLS = 'ohr-chanukah-coloring-fills';
const STORAGE_COLORING_STROKES = 'ohr-chanukah-coloring-strokes';

export function ColoringStudio() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(COLORING_WORKSHEETS[0].id);
  const [tool, setTool] = useState<ToolMode>('fill');
  const [activeColor, setActiveColor] = useState<string>(CRAYON_PALETTE[2].hex);
  const [brushSize, setBrushSize] = useState<number>(12);
  const [fillsBySheet, setFillsBySheet] = useState<Record<string, Record<string, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COLORING_FILLS);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return {};
  });
  const [strokesBySheet, setStrokesBySheet] = useState<Record<string, FreehandStroke[]>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COLORING_STROKES);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return {};
  });
  const [historyBySheet, setHistoryBySheet] = useState<
    Record<string, Array<{ type: 'fill'; regionId: string; prevColor?: string } | { type: 'stroke' }>>
  >({});
  const [printMode, setPrintMode] = useState<'blank' | 'colored' | 'all-blank' | 'all-colored'>('blank');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COLORING_FILLS, JSON.stringify(fillsBySheet));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [fillsBySheet]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COLORING_STROKES, JSON.stringify(strokesBySheet));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [strokesBySheet]);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const activeStrokeRef = useRef<FreehandStroke | null>(null);

  const currentWorksheet =
    COLORING_WORKSHEETS.find((w) => w.id === selectedId) ?? COLORING_WORKSHEETS[0];
  const currentFills = fillsBySheet[selectedId] ?? {};
  const currentStrokes = strokesBySheet[selectedId] ?? [];
  const currentHistory = historyBySheet[selectedId] ?? [];

  // Re-render freehand strokes onto the transparent overlay canvas
  const redrawCanvas = useCallback(
    (strokes: FreehandStroke[], liveStroke?: FreehandStroke | null) => {
      const canvas = drawCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const list = liveStroke ? [...strokes, liveStroke] : strokes;

      for (const stroke of list) {
        if (stroke.points.length < 2) continue;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = stroke.size;
        if (stroke.isEraser) {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.strokeStyle = 'rgba(0,0,0,1)';
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = stroke.color;
          ctx.globalAlpha = 0.85;
        }
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }
    },
    []
  );

  useEffect(() => {
    redrawCanvas(currentStrokes);
  }, [selectedId, currentStrokes, redrawCanvas]);

  const handleFillRegion = (regionId: string) => {
    if (tool !== 'fill') return;
    const prevColor = currentFills[regionId];
    const nextColor = activeColor;
    if (prevColor === nextColor) return;

    setFillsBySheet((prev) => ({
      ...prev,
      [selectedId]: {
        ...(prev[selectedId] ?? {}),
        [regionId]: nextColor,
      },
    }));
    setHistoryBySheet((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), { type: 'fill', regionId, prevColor }],
    }));
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (tool === 'fill') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    isDrawingRef.current = true;
    activeStrokeRef.current = {
      points: [pt, { x: pt.x + 0.1, y: pt.y + 0.1 }],
      color: activeColor,
      size: tool === 'eraser' ? brushSize * 1.8 : brushSize,
      isEraser: tool === 'eraser',
    };
    redrawCanvas(currentStrokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    const pt = getCanvasPoint(e);
    activeStrokeRef.current.points.push(pt);
    redrawCanvas(currentStrokes, activeStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    const completed = activeStrokeRef.current;
    isDrawingRef.current = false;
    activeStrokeRef.current = null;

    setStrokesBySheet((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), completed],
    }));
    setHistoryBySheet((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), { type: 'stroke' }],
    }));
  };

  const handleUndo = () => {
    if (currentHistory.length === 0) return;
    const lastAction = currentHistory[currentHistory.length - 1];
    setHistoryBySheet((prev) => ({
      ...prev,
      [selectedId]: (prev[selectedId] ?? []).slice(0, -1),
    }));

    if (lastAction.type === 'fill') {
      setFillsBySheet((prev) => {
        const nextSheet = { ...(prev[selectedId] ?? {}) };
        if (lastAction.prevColor === undefined) {
          delete nextSheet[lastAction.regionId];
        } else {
          nextSheet[lastAction.regionId] = lastAction.prevColor;
        }
        return { ...prev, [selectedId]: nextSheet };
      });
    } else {
      setStrokesBySheet((prev) => ({
        ...prev,
        [selectedId]: (prev[selectedId] ?? []).slice(0, -1),
      }));
    }
  };

  const handleClearSheet = () => {
    setFillsBySheet((prev) => ({ ...prev, [selectedId]: {} }));
    setStrokesBySheet((prev) => ({ ...prev, [selectedId]: [] }));
    setHistoryBySheet((prev) => ({ ...prev, [selectedId]: [] }));
  };

  const handlePrint = (mode: 'blank' | 'colored' | 'all-blank' | 'all-colored') => {
    delete document.body.dataset.printTarget;
    setPrintMode(mode);
    window.setTimeout(() => {
      window.print();
    }, 90);
  };

  const handleDownloadPng = (asBlank: boolean) => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const cloned = svgEl.cloneNode(true) as SVGSVGElement;
    if (asBlank) {
      cloned.querySelectorAll('[fill]').forEach((el) => {
        const current = el.getAttribute('fill');
        if (current && current !== 'none' && current !== '#1A1714') {
          el.setAttribute('fill', '#FFFFFF');
        }
      });
    }

    const svgData = new XMLSerializer().serializeToString(cloned);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = 1700;
      exportCanvas.height = 2200; // Crisp 8.5x11 US Letter proportion
      const ctx = exportCanvas.getContext('2d');
      if (!ctx) return;

      // Crisp white worksheet paper
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

      // Header bar: Worksheet Title & Child Name line
      ctx.fillStyle = '#57534E';
      ctx.font = '600 22px sans-serif';
      ctx.fillText('OHR CHANUKAH · KIDS COLORING WORKSHEET', 80, 96);

      ctx.fillStyle = '#1A1714';
      ctx.font = 'bold 54px Georgia, serif';
      ctx.fillText(currentWorksheet.title, 80, 158);

      ctx.font = '28px sans-serif';
      ctx.fillStyle = '#1A1714';
      ctx.fillText('Name: ____________________________', 1050, 152);

      // Hairline divider under header
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(80, 192);
      ctx.lineTo(1620, 192);
      ctx.stroke();

      // Draw crisp SVG art centered cleanly on the Letter page
      const artWidth = 1540;
      const artHeight = Math.round((artWidth * 620) / 800); // 1193px
      const artX = 80;
      const artY = 260;
      ctx.drawImage(img, artX, artY, artWidth, artHeight);

      // Composite freehand crayon strokes if exporting colored version
      if (!asBlank && drawCanvasRef.current) {
        ctx.drawImage(drawCanvasRef.current, artX, artY, artWidth, artHeight);
      }

      // Fun Fact Footer Box
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(80, 1960);
      ctx.lineTo(1620, 1960);
      ctx.stroke();

      ctx.fillStyle = '#1A1714';
      ctx.font = 'italic 30px Georgia, serif';
      const words = currentWorksheet.funFact.split(' ');
      let line = '';
      let y = 2020;
      for (const word of words) {
        const testLine = line ? `${line} ${word}` : word;
        if (ctx.measureText(testLine).width > 1520 && line) {
          ctx.fillText(line, 80, y);
          line = word;
          y += 42;
        } else {
          line = testLine;
        }
      }
      if (line) {
        ctx.fillText(line, 80, y);
      }

      URL.revokeObjectURL(url);

      const link = document.createElement('a');
      link.download = `chanukah-${currentWorksheet.id}-${asBlank ? 'blank-worksheet' : 'colored'}.png`;
      link.href = exportCanvas.toDataURL('image/png');
      link.click();
    };

    img.src = url;
  };

  const handleDownloadBlankSvg = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const cloned = svgEl.cloneNode(true) as SVGSVGElement;
    cloned.querySelectorAll('[fill]').forEach((el) => {
      const current = el.getAttribute('fill');
      if (current && current !== 'none' && current !== '#1A1714') {
        el.setAttribute('fill', '#FFFFFF');
      }
    });
    const svgData = new XMLSerializer().serializeToString(cloned);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `chanukah-${currentWorksheet.id}-blank.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section
        id="kids-coloring"
        className="py-12 sm:py-16 lg:py-24 scroll-mt-4 md:scroll-mt-16 border-t border-[#E2DBD0] bg-[#EFEAE0]/50 no-print"
        aria-labelledby="coloring-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2.5 sm:mb-3">
                {t.coloring.kicker}
              </p>
              <h2
                id="coloring-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
              >
                {t.coloring.heading}
              </h2>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                {t.coloring.description}
              </p>
            </div>

            {/* Print & Export Actions */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-2.5">
              <ShareModuleButton
                target={{ chapter: 'coloring', anchor: 'kids-coloring' }}
                title={t.coloring.heading}
                variant="subtle"
              />
              <button
                type="button"
                onClick={() => handlePrint('blank')}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
              >
                <Printer className="w-4 h-4" />
                {t.coloring.printBlank}
              </button>
              <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => handlePrint('all-blank')}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 min-h-[44px] py-2.5 rounded-xl sm:rounded-lg bg-white border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F9F6F0] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E]"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  {t.coloring.printAll(COLORING_WORKSHEETS.length)}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPng(true)}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 min-h-[44px] py-2.5 rounded-xl sm:rounded-lg bg-white border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F9F6F0] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  {t.coloring.blankPng}
                </button>
              </div>
            </div>
          </div>

          {/* 10-Worksheet Selector (Horizontal swipe carousel on mobile, 3-5 col grid on sm+) */}
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 mb-6 sm:mb-8">
            {COLORING_WORKSHEETS.map((sheet) => {
              const active = sheet.id === selectedId;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setSelectedId(sheet.id)}
                  className={`group w-[148px] sm:w-auto shrink-0 snap-start text-left p-2.5 rounded-xl border transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#1D3B6E] ${
                    active
                      ? 'bg-white border-[#1D3B6E] ring-1 ring-[#1D3B6E]'
                      : 'bg-white/80 border-[#E2DBD0] hover:bg-white hover:border-[#C8BFB0]'
                  }`}
                >
                  <div className="rounded-lg overflow-hidden border border-[#EFEAE0] bg-white mb-2 aspect-[4/3] flex items-center justify-center p-1">
                    <ColoringWorksheetArtwork
                      worksheetId={sheet.id}
                      regionColors={fillsBySheet[sheet.id] ?? {}}
                      interactive={false}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p
                    className={`text-xs font-semibold truncate ${
                      active ? 'text-[#1D3B6E]' : 'text-[#1C1917]'
                    }`}
                  >
                    {sheet.title}
                  </p>
                  <p className="text-[11px] text-[#57534E] truncate mt-0.5">
                    {sheet.ageNote}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Main Interactive Coloring Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left/Main Stage: Interactive SVG + Freehand Crayon Canvas (8 cols) */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E2DBD0] p-4 sm:p-6">
              {/* Worksheet Top Header Bar (Just like a real school worksheet) */}
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-4 border-b border-[#EFEAE0]">
                <div>
                  <h3 className="text-xl font-serif font-medium text-[#1C1917]">
                    {currentWorksheet.title}
                  </h3>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    {currentWorksheet.subtitle}
                  </p>
                </div>
                <span className="font-hebrew text-lg text-[#1D3B6E]">
                  {currentWorksheet.hebrewTitle}
                </span>
              </div>

              {/* Layered Coloring Canvas (Always LTR for exact SVG/canvas alignment) */}
              <div dir="ltr" className="relative rounded-xl overflow-hidden bg-white border border-[#E2DBD0] select-none touch-manipulation">
                <ColoringWorksheetArtwork
                  svgRef={svgRef}
                  worksheetId={currentWorksheet.id}
                  regionColors={currentFills}
                  interactive={tool === 'fill'}
                  onFillRegion={handleFillRegion}
                  className="w-full h-auto block"
                />

                {/* Transparent Freehand Crayon Overlay */}
                <canvas
                  ref={drawCanvasRef}
                  width={800}
                  height={620}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className={`absolute inset-0 w-full h-full touch-none ${
                    tool === 'fill'
                      ? 'pointer-events-none'
                      : tool === 'eraser'
                      ? 'cursor-cell'
                      : 'cursor-crosshair'
                  }`}
                />
              </div>

              {/* Kid-Friendly Chanukah Fact Footer */}
              <p className="mt-4 text-xs sm:text-sm text-[#44403C] font-serif italic leading-relaxed">
                {currentWorksheet.funFact}
              </p>
            </div>

            {/* Right Control Palette Deck (4 cols) */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E2DBD0] p-4 sm:p-6 space-y-5 sm:space-y-6">
              {/* Tool Switcher */}
              <div>
                <p className="text-xs font-medium text-[#57534E] mb-2.5">
                  {t.coloring.coloringTool}
                </p>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F9F6F0] rounded-xl border border-[#E2DBD0]">
                  {(
                    [
                      { id: 'fill', label: t.coloring.tapFill, icon: PaintBucket },
                      { id: 'crayon', label: t.coloring.crayon, icon: Pencil },
                      { id: 'eraser', label: t.coloring.eraser, icon: Eraser },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = tool === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTool(item.id)}
                        className={`flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2.5 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer touch-manipulation ${
                          active
                            ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                            : 'text-[#44403C] hover:text-[#1C1917] hover:bg-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#57534E]">
                  {tool === 'fill'
                    ? t.coloring.tapFillHint
                    : tool === 'crayon'
                    ? 'Draw freely across the page with your finger or mouse.'
                    : 'Drag over crayon marks to erase freehand strokes.'}
                </p>
              </div>

              {/* Brush Size (shown in Crayon or Eraser mode) */}
              {tool !== 'fill' && (
                <div>
                  <div className="flex items-center justify-between text-xs text-[#57534E] mb-2">
                    <span>Brush Size</span>
                    <span className="tabular-nums font-medium text-[#1C1917]">{brushSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={28}
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    aria-label="Crayon brush size"
                    className="w-full h-2.5 sm:h-1.5 bg-[#EFEAE0] rounded-lg appearance-none cursor-pointer accent-[#1D3B6E]"
                  />
                </div>
              )}

              {/* 16-Color Crayon Palette */}
              <div>
                <div className="flex items-center justify-between text-xs text-[#57534E] mb-3">
                  <span>Crayon Colors</span>
                  <span className="font-medium text-[#1C1917]">
                    {CRAYON_PALETTE.find((c) => c.hex === activeColor)?.name ?? 'Selected'}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {CRAYON_PALETTE.map((swatch) => {
                    const selected = activeColor === swatch.hex && tool !== 'eraser';
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => {
                          setActiveColor(swatch.hex);
                          if (tool === 'eraser') setTool('crayon');
                        }}
                        title={swatch.name}
                        aria-label={`Select color ${swatch.name}`}
                        aria-pressed={selected}
                        className={`h-11 sm:h-10 rounded-xl sm:rounded-lg border transition-transform cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E] ${
                          selected
                            ? 'ring-2 ring-[#1D3B6E] ring-offset-2 scale-105 border-[#1C1917]/30'
                            : 'border-[#D6CEBE] hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Canvas Actions */}
              <div className="pt-4 border-t border-[#EFEAE0] grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={currentHistory.length === 0}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2.5 px-3 rounded-xl sm:rounded-lg border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#F9F6F0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  {t.coloring.undo}
                </button>
                <button
                  type="button"
                  onClick={handleClearSheet}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 py-2.5 px-3 rounded-xl sm:rounded-lg border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#F9F6F0] transition-colors cursor-pointer touch-manipulation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.coloring.clear}
                </button>
              </div>

              {/* Print & Download Options for Parents & Teachers */}
              <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
                <p className="text-xs font-medium text-[#57534E]">
                  Print & Classroom Exports
                </p>
                <button
                  type="button"
                  onClick={() => handlePrint('blank')}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#1D3B6E] text-[#F9F6F0] text-xs font-medium hover:bg-[#13284D] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Blank B&W Worksheet
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('all-blank')}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print All {COLORING_WORKSHEETS.length} Blank Worksheets (Book)
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPng(true)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Blank B&W Sheet (PNG)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBlankSvg}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Blank Vector (SVG)
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPng(false)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Colored Artwork (PNG)
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('colored')}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-xs font-medium text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Colored Artwork
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('all-colored')}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#B86F14] text-white text-xs font-medium hover:bg-[#9C5C0E] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Keepsake Packet (Saved Colors)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Full-Page Print Sheet(s) (Only Visible in @media print) */}
      {printMode === 'all-blank' || printMode === 'all-colored' ? (
        <div className="hidden print-only-book">
          {COLORING_WORKSHEETS.map((sheet) => (
            <div key={`print-${sheet.id}`} className="print-only-sheet p-4">
              <div className="w-full flex items-baseline justify-between border-b-2 border-[#1A1714] pb-3 mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#44403C]">
                    Ohr Chanukah · {printMode === 'all-colored' ? 'Kids Chanukah Keepsake Packet' : 'Kids Coloring Book'}
                  </p>
                  <h1 className="text-2xl font-serif font-bold text-[#000000]">
                    {sheet.title}
                  </h1>
                </div>
                <div className="text-sm text-[#000000] font-medium">
                  Name: ________________________________
                </div>
              </div>

              <div className="w-full flex-1 flex items-center justify-center">
                <ColoringWorksheetArtwork
                  worksheetId={sheet.id}
                  regionColors={printMode === 'all-colored' ? (fillsBySheet[sheet.id] ?? {}) : {}}
                  interactive={false}
                  forceBlank={printMode === 'all-blank'}
                  className="w-full max-h-[7.6in] h-auto"
                />
              </div>

              <div className="w-full border-t border-[#1A1714] pt-3 mt-4 text-center">
                <p className="text-xs font-serif italic text-[#1A1714]">
                  {sheet.funFact}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="hidden print-only-sheet p-4">
          <div className="w-full flex items-baseline justify-between border-b-2 border-[#1A1714] pb-3 mb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#44403C]">
                Ohr Chanukah · Kids Coloring Book
              </p>
              <h1 className="text-2xl font-serif font-bold text-[#000000]">
                {currentWorksheet.title}
              </h1>
            </div>
            <div className="text-sm text-[#000000] font-medium">
              Name: ________________________________
            </div>
          </div>

          <div className="w-full flex-1 flex items-center justify-center">
            <ColoringWorksheetArtwork
              worksheetId={currentWorksheet.id}
              regionColors={currentFills}
              interactive={false}
              forceBlank={printMode === 'blank'}
              className="w-full max-h-[7.6in] h-auto"
            />
          </div>

          <div className="w-full border-t border-[#1A1714] pt-3 mt-4 text-center">
            <p className="text-xs font-serif italic text-[#1A1714]">
              {currentWorksheet.funFact}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
