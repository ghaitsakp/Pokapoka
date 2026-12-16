import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eraser,
  Keyboard,
  PenTool,
  Play,
  RotateCcw,
  Undo2,
  Volume2,
} from 'lucide-react';
import { CYRILLIC_ALPHABET } from '../data/cyrillic';
import { RUSSIAN_KEYBOARD_ROWS, TYPING_PROMPTS } from '../data/curriculum';
import { playFeedbackTone, speakRussian } from '../utils/audio';

interface WritingStudioProps {
  initialLetterId?: string;
  writtenLetters: string[];
  onMarkLetterWritten: (letterId: string) => void;
}

type WritingMode = 'kanvas' | 'ketik';
type ScriptStyle = 'cetak' | 'kursif';

interface Point {
  x: number;
  y: number;
}

interface StrokeRecord {
  points: Point[];
  width: number;
}

function convertPhoneticLatinToCyrillic(input: string): string {
  let text = input.toLowerCase();
  const multiMap: [string, string][] = [
    ['shch', 'щ'],
    ['zh', 'ж'],
    ['kh', 'х'],
    ['ts', 'ц'],
    ['ch', 'ч'],
    ['sh', 'ш'],
    ['yo', 'ё'],
    ['yu', 'ю'],
    ['ya', 'я'],
    ['ye', 'е'],
  ];
  for (const [lat, cyr] of multiMap) {
    text = text.split(lat).join(cyr);
  }
  const singleMap: Record<string, string> = {
    a: 'а',
    b: 'б',
    v: 'в',
    g: 'г',
    d: 'д',
    e: 'е',
    z: 'з',
    i: 'и',
    j: 'й',
    k: 'к',
    l: 'л',
    m: 'м',
    n: 'н',
    o: 'о',
    p: 'п',
    r: 'р',
    s: 'с',
    t: 'т',
    u: 'у',
    f: 'ф',
    y: 'ы',
    "'": 'ь',
    '`': 'ъ',
  };
  let result = '';
  for (const ch of text) {
    result += singleMap[ch] ?? ch;
  }
  return result;
}

export function WritingStudio({
  initialLetterId,
  writtenLetters,
  onMarkLetterWritten,
}: WritingStudioProps) {
  const [mode, setMode] = useState<WritingMode>('kanvas');

  // Canvas state
  const [selectedId, setSelectedId] = useState<string>(
    initialLetterId || CYRILLIC_ALPHABET[0].id
  );
  const [scriptStyle, setScriptStyle] = useState<ScriptStyle>('cetak');
  const [guideOpacity, setGuideOpacity] = useState<number>(28);
  const [penWidth, setPenWidth] = useState<number>(8);
  const [strokes, setStrokes] = useState<StrokeRecord[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [animatingStrokeIdx, setAnimatingStrokeIdx] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<Point[]>([]);

  // Typing drill state
  const [promptIdx, setPromptIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [phoneticInputMode, setPhoneticInputMode] = useState(true);
  const [showKeyHints, setShowKeyHints] = useState(true);
  const [typingSuccess, setTypingSuccess] = useState(false);

  useEffect(() => {
    if (initialLetterId) {
      setSelectedId(initialLetterId);
      setStrokes([]);
      setMode('kanvas');
    }
  }, [initialLetterId]);

  const currentLetter =
    CYRILLIC_ALPHABET.find((l) => l.id === selectedId) || CYRILLIC_ALPHABET[0];

  const redrawCanvas = useCallback(
    (strokeList: StrokeRecord[], livePoints?: Point[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#0f172a';

      const drawPath = (pts: Point[], width: number) => {
        if (pts.length === 0) return;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        if (pts.length === 1) {
          ctx.lineTo(pts[0].x + 0.1, pts[0].y + 0.1);
        } else {
          for (let i = 1; i < pts.length; i++) {
            const midX = (pts[i - 1].x + pts[i].x) / 2;
            const midY = (pts[i - 1].y + pts[i].y) / 2;
            ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, midX, midY);
          }
          const last = pts[pts.length - 1];
          ctx.lineTo(last.x, last.y);
        }
        ctx.stroke();
      };

      for (const s of strokeList) {
        drawPath(s.points, s.width);
      }
      if (livePoints && livePoints.length > 0) {
        drawPath(livePoints, penWidth);
      }
      ctx.restore();
    },
    [penWidth]
  );

  useEffect(() => {
    redrawCanvas(strokes);
  }, [strokes, redrawCanvas, mode]);

  useEffect(() => {
    const handleResize = () => redrawCanvas(strokes);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [strokes, redrawCanvas]);

  const getRelativePoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getRelativePoint(e);
    activeStrokeRef.current = [pt];
    setIsDrawing(true);
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const pt = getRelativePoint(e);
    activeStrokeRef.current.push(pt);
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (activeStrokeRef.current.length > 0) {
      const next = [...strokes, { points: activeStrokeRef.current, width: penWidth }];
      setStrokes(next);
      activeStrokeRef.current = [];
      onMarkLetterWritten(currentLetter.id);
    }
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setStrokes([]);
  };

  const handleAnimateStrokes = () => {
    if (currentLetter.strokePaths.length === 0) return;
    setAnimatingStrokeIdx(0);
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      if (idx >= currentLetter.strokePaths.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setAnimatingStrokeIdx(null), 900);
      } else {
        setAnimatingStrokeIdx(idx);
      }
    }, 850);
  };

  const handleNextLetter = () => {
    onMarkLetterWritten(currentLetter.id);
    const currentIdx = CYRILLIC_ALPHABET.findIndex((l) => l.id === currentLetter.id);
    const nextLetter = CYRILLIC_ALPHABET[(currentIdx + 1) % CYRILLIC_ALPHABET.length];
    setSelectedId(nextLetter.id);
    setStrokes([]);
    setAnimatingStrokeIdx(null);
  };

  const currentPrompt = TYPING_PROMPTS[promptIdx];

  const evaluateTyped = (nextVal: string) => {
    setTypedText(nextVal);
    const normalized = nextVal.trim().toLowerCase();
    if (normalized === currentPrompt.targetPlain) {
      setTypingSuccess(true);
      playFeedbackTone('complete');
      speakRussian(currentPrompt.targetPlain, { rate: 0.9 });
    } else {
      setTypingSuccess(false);
    }
  };

  const handlePhysicalInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const converted = phoneticInputMode ? convertPhoneticLatinToCyrillic(raw) : raw;
    evaluateTyped(converted);
  };

  const handleVirtualKey = (char: string) => {
    evaluateTyped(typedText + char);
  };

  return (
    <div className="space-y-6">
      {/* Top Workspace Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Studio Menulis &amp; Mengetik Ceria
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Jangan takut garisnya miring! Tebalkan huruf cetak maupun sambung di buku bergaris,
            lalu coba ketik kata pertamamu.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-xl self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setMode('kanvas')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'kanvas'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Kanvas Tulis Tangan</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('ketik')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'ketik'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>Papan Ketik Kiril</span>
          </button>
        </div>
      </div>

      {/* MODE 1: HANDWRITING CANVAS */}
      {mode === 'kanvas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Interactive Drawing Canvas */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-extrabold text-slate-900">
                  {currentLetter.upper} {currentLetter.lower}
                </span>
                <span className="text-xs font-mono text-sky-700 font-semibold">
                  [{currentLetter.soundId}]
                </span>
              </div>

              <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setScriptStyle('cetak')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    scriptStyle === 'cetak'
                      ? 'bg-white text-sky-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Huruf Cetak
                </button>
                <button
                  type="button"
                  onClick={() => setScriptStyle('kursif')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    scriptStyle === 'kursif'
                      ? 'bg-white text-sky-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Huruf Sambung
                </button>
              </div>
            </div>

            {/* Cozy Notebook Ruled Paper Container */}
            <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl border border-sky-200 bg-[#FFFEFA] overflow-hidden select-none touch-none">
              {/* Notebook Guide Lines SVG */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
                viewBox="0 0 400 300"
              >
                <line x1="0" y1="60" x2="400" y2="60" stroke="#bae6fd" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="120" x2="400" y2="120" stroke="#bae6fd" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="220" x2="400" y2="220" stroke="#7dd3fc" strokeWidth="1.5" />
                <line x1="0" y1="265" x2="400" y2="265" stroke="#e0f2fe" strokeWidth="1" strokeDasharray="4 4" />
                {scriptStyle === 'kursif' &&
                  [40, 100, 160, 220, 280, 340, 400].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x - 75}
                      y2="300"
                      stroke="#fce7f3"
                      strokeWidth="1"
                    />
                  ))}
              </svg>

              {/* Ghost Letter / Vector Stroke Guide */}
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ opacity: guideOpacity / 100 }}
              >
                {scriptStyle === 'cetak' ? (
                  <svg viewBox="0 0 100 100" className="w-64 h-64">
                    {currentLetter.strokePaths.map((d, idx) => (
                      <path
                        key={d}
                        d={d}
                        fill="none"
                        stroke={animatingStrokeIdx === idx ? '#0284c7' : '#334155'}
                        strokeWidth={animatingStrokeIdx === idx ? 6 : 4.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                  </svg>
                ) : (
                  <div className="font-cyrillic-serif italic text-[170px] leading-none text-sky-900 select-none">
                    {currentLetter.upper} {currentLetter.lower}
                  </div>
                )}
              </div>

              {/* Active Stroke Order Animated Overlay */}
              {animatingStrokeIdx !== null && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-64 h-64">
                    {currentLetter.strokePaths.map((d, idx) =>
                      idx <= animatingStrokeIdx ? (
                        <path
                          key={d}
                          d={d}
                          fill="none"
                          stroke={idx === animatingStrokeIdx ? '#e11d48' : '#0284c7'}
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : null
                    )}
                  </svg>
                </div>
              )}

              {/* Drawing Canvas */}
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative z-10 w-full h-full cursor-crosshair touch-none"
              />

              {strokes.length === 0 && (
                <div className="absolute bottom-3 left-4 pointer-events-none text-xs text-slate-400">
                  Coret dengan mouse atau jarimu di atas garis buku ini!
                </div>
              )}
            </div>

            {/* Canvas Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={strokes.length === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  <span>Urungkan</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={strokes.length === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Bersihkan</span>
                </button>
                <button
                  type="button"
                  onClick={handleAnimateStrokes}
                  disabled={scriptStyle === 'kursif'}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-200 bg-sky-50 text-xs font-bold text-sky-800 hover:bg-sky-100 disabled:opacity-40 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Lihat Cara Tarik Garis</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleNextLetter}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Lanjut Huruf Berikutnya →</span>
              </button>
            </div>
          </div>

          {/* Right Deck: Controls, Stroke Steps & 33-Letter Picker */}
          <div className="lg:col-span-5 space-y-5">
            {/* Sliders & Audio */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  Pengaturan Buku Tulis
                </h2>
                <button
                  type="button"
                  onClick={() => speakRussian(currentLetter.speakSample, { rate: 0.85 })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-300 bg-white hover:bg-sky-50 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                  <span>Dengar Bunyi</span>
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <label htmlFor="guide-opacity" className="text-slate-600 font-semibold">
                      Tebal Bayangan Panduan
                    </label>
                    <span className="font-mono text-slate-900 tabular-nums">{guideOpacity}%</span>
                  </div>
                  <input
                    id="guide-opacity"
                    type="range"
                    min={0}
                    max={80}
                    value={guideOpacity}
                    onChange={(e) => setGuideOpacity(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <label htmlFor="pen-width" className="text-slate-600 font-semibold">
                      Ukuran Spidol
                    </label>
                    <span className="font-mono text-slate-900 tabular-nums">{penWidth} px</span>
                  </div>
                  <input
                    id="pen-width"
                    type="range"
                    min={3}
                    max={14}
                    value={penWidth}
                    onChange={(e) => setPenWidth(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Stroke Step List */}
              <div className="pt-3 border-t border-stone-100 space-y-2">
                <p className="text-xs font-bold text-slate-900">
                  Langkah Menulis Huruf {currentLetter.upper}:
                </p>
                <ol className="space-y-1.5 text-xs text-slate-600">
                  {currentLetter.strokeInstructions.map((step, idx) => (
                    <li
                      key={step}
                      className={`flex items-start gap-2 ${
                        animatingStrokeIdx === idx ? 'text-sky-700 font-bold' : ''
                      }`}
                    >
                      <span className="font-mono text-slate-400 tabular-nums">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                {currentLetter.cursiveNote && (
                  <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5 mt-2">
                    <span className="font-bold">Catatan Huruf Sambung: </span>
                    {currentLetter.cursiveNote}
                  </p>
                )}
              </div>
            </div>

            {/* Compact 33-Letter Selector */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">Pilih Huruf Lainnya</span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {writtenLetters.length}/33 dicoba
                </span>
              </div>
              <div className="grid grid-cols-7 sm:grid-cols-8 gap-1.5">
                {CYRILLIC_ALPHABET.map((l) => {
                  const active = l.id === currentLetter.id;
                  const done = writtenLetters.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(l.id);
                        setStrokes([]);
                        setAnimatingStrokeIdx(null);
                      }}
                      className={`relative py-2 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : done
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100/70'
                          : 'bg-[#FFFDF8] border-stone-200 text-slate-800 hover:bg-sky-50'
                      }`}
                    >
                      {l.upper}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: VIRTUAL RUSSIAN KEYBOARD & SPELLING DRILLS */}
      {mode === 'ketik' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Prompt + Input + Virtual Keyboard */}
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Tantangan Ketik #{promptIdx + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span>Level {currentPrompt.level}</span>
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <h2 className="text-3xl font-extrabold text-slate-900">
                    {currentPrompt.targetStressed}
                  </h2>
                  <button
                    type="button"
                    onClick={() => speakRussian(currentPrompt.targetPlain, { rate: 0.85 })}
                    className="p-2 rounded-xl border border-stone-200 bg-[#FFFDF8] hover:bg-sky-50 text-sky-700 cursor-pointer"
                    aria-label="Dengarkan kata target"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  [{currentPrompt.translit}] · Artinya:{' '}
                  <span className="font-bold text-slate-800">{currentPrompt.meaningId}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhoneticInputMode((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    phoneticInputMode
                      ? 'bg-sky-50 border-sky-200 text-sky-800'
                      : 'bg-white border-stone-300 text-slate-700'
                  }`}
                >
                  Ketik Bunyi Latin: {phoneticInputMode ? 'Aktif' : 'Mati'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowKeyHints((v) => !v)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-stone-300 bg-white text-slate-700 hover:bg-stone-50 cursor-pointer"
                >
                  {showKeyHints ? 'Sembunyikan Bantuan' : 'Tampilkan Bantuan'}
                </button>
              </div>
            </div>

            {/* Typing Input Box */}
            <div className="space-y-2">
              <label htmlFor="cyrillic-typing-input" className="text-xs font-semibold text-slate-600">
                {phoneticInputMode
                  ? 'Ketik pakai keyboard biasa (contoh: ketik "privet" jadi "привет") atau klik tombol lucu di bawah:'
                  : 'Klik tombol huruf Kiril di bawah untuk mengeja kata ini:'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="cyrillic-typing-input"
                  type="text"
                  value={typedText}
                  onChange={handlePhysicalInputChange}
                  placeholder={`Ketik "${currentPrompt.targetPlain}"...`}
                  className={`flex-1 px-4 py-3 rounded-xl border text-xl font-bold transition-colors ${
                    typingSuccess
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : 'bg-[#FFFDF8] border-stone-300 text-slate-900'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    setTypedText('');
                    setTypingSuccess(false);
                  }}
                  className="px-3.5 py-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-slate-700 cursor-pointer"
                  aria-label="Hapus ketikan"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {typingSuccess && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Keren banget! Ejaan &ldquo;{currentPrompt.targetPlain}&rdquo; tepat!</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = (promptIdx + 1) % TYPING_PROMPTS.length;
                      setPromptIdx(next);
                      setTypedText('');
                      setTypingSuccess(false);
                    }}
                    className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg cursor-pointer"
                  >
                    Kata Berikutnya →
                  </button>
                </div>
              )}
            </div>

            {/* Virtual Russian ЙЦУКЕН Keyboard */}
            <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3 sm:p-4 space-y-2 select-none">
              {RUSSIAN_KEYBOARD_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex justify-center gap-1 sm:gap-1.5">
                  {row.map((k) => (
                    <button
                      key={k.ru}
                      type="button"
                      onClick={() => handleVirtualKey(k.ru)}
                      className="flex-1 max-w-[54px] min-h-[46px] rounded-xl bg-white border border-stone-300 hover:bg-sky-100 hover:border-sky-300 active:translate-y-px transition-all flex flex-col items-center justify-center cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-slate-900 leading-none">
                        {k.ru}
                      </span>
                      {showKeyHints && (
                        <span className="text-[10px] font-mono text-slate-400 mt-0.5 leading-none">
                          {k.hint}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ))}
              <div className="flex justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleVirtualKey(' ')}
                  className="flex-1 max-w-[260px] h-10 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  Spasi (Пробел)
                </button>
                <button
                  type="button"
                  onClick={() => evaluateTyped(typedText.slice(0, -1))}
                  className="px-4 h-10 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Hapus ⌫
                </button>
              </div>
            </div>
          </div>

          {/* Right: Drill List */}
          <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Pilih Kata untuk Latihan</h3>
            <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
              {TYPING_PROMPTS.map((item, idx) => {
                const active = idx === promptIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPromptIdx(idx);
                      setTypedText('');
                      setTypingSuccess(false);
                    }}
                    className={`w-full px-3.5 py-3 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active ? 'bg-sky-50 text-sky-900' : 'bg-white hover:bg-stone-50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">{item.targetStressed}</p>
                      <p className="text-xs text-slate-500">{item.meaningId}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 shrink-0">
                      {item.level}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
