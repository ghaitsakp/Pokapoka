import { useState, useMemo } from 'react';
import { CheckCircle2, PenTool, Volume2, ArrowRight, Circle } from 'lucide-react';
import {
  CYRILLIC_ALPHABET,
  CyrillicLetter,
  LetterCategory,
} from '../data/cyrillic';
import { speakRussian } from '../utils/audio';

interface AlphabetStudioProps {
  masteredLetters: string[];
  onToggleMastered: (letterId: string) => void;
  onPracticeWriting: (letterId: string) => void;
}

type FilterOption = 'all' | LetterCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Semua (33)' },
  { id: 'true_friend', label: 'Mirip Latin' },
  { id: 'false_friend', label: 'Unik Menipu' },
  { id: 'vowel', label: 'Vokal (10)' },
  { id: 'unique_consonant', label: 'Konsonan Unik' },
  { id: 'sign', label: 'Tanda (Ъ/Ь)' },
];

export function AlphabetStudio({
  masteredLetters,
  onToggleMastered,
  onPracticeWriting,
}: AlphabetStudioProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [selectedId, setSelectedId] = useState<string>(CYRILLIC_ALPHABET[0].id);
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  const filteredLetters = useMemo(() => {
    if (filter === 'all') return CYRILLIC_ALPHABET;
    return CYRILLIC_ALPHABET.filter((l) => l.category === filter);
  }, [filter]);

  const selectedLetter: CyrillicLetter = useMemo(() => {
    return (
      CYRILLIC_ALPHABET.find((l) => l.id === selectedId) || CYRILLIC_ALPHABET[0]
    );
  }, [selectedId]);

  const isMastered = masteredLetters.includes(selectedLetter.id);

  const handleSpeak = (text: string, rate = 0.9) => {
    speakRussian(text, {
      rate,
      onStart: () => setSpeakingText(text),
      onEnd: () => setSpeakingText(null),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Kenalan dengan 33 Huruf Kiril (Азбука)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Ketuk kartu huruf mana saja untuk mendengar suaranya dan melihat bentuk cetak maupun
            tulisan sambung yang lucu!
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-xl overflow-x-auto max-w-full">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                const firstMatch =
                  tab.id === 'all'
                    ? CYRILLIC_ALPHABET[0]
                    : CYRILLIC_ALPHABET.find((l) => l.category === tab.id);
                if (firstMatch && !filteredLetters.some((l) => l.id === selectedId)) {
                  setSelectedId(firstMatch.id);
                }
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-sky-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: 33-Letter Interactive Grid */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-5">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-100">
            <span className="text-xs font-semibold text-slate-500">
              Menampilkan {filteredLetters.length} huruf · Ketuk untuk dengar &amp; intip detail
            </span>
            <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
              Hafal: {masteredLetters.length}/33
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
            {filteredLetters.map((letter) => {
              const active = letter.id === selectedLetter.id;
              const mastered = masteredLetters.includes(letter.id);
              const isFalseFriend = letter.category === 'false_friend';

              return (
                <button
                  key={letter.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(letter.id);
                    handleSpeak(letter.speakSample, 0.9);
                  }}
                  className={`relative p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[88px] ${
                    active
                      ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                      : mastered
                      ? 'bg-emerald-50/60 border-emerald-200 text-slate-900 hover:bg-emerald-50'
                      : 'bg-[#FFFDF8] border-stone-200 text-slate-900 hover:bg-sky-50/50 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        active ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      {String(letter.index).padStart(2, '0')}
                    </span>
                    {mastered && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          active ? 'text-white' : 'text-emerald-600'
                        }`}
                        aria-label="Sudah hafal"
                      />
                    )}
                  </div>

                  <div className="my-1 text-2xl font-extrabold leading-none">
                    {letter.upper} {letter.lower}
                  </div>

                  <div className="flex items-center justify-between gap-1 w-full">
                    <span
                      className={`text-xs font-medium truncate ${
                        active ? 'text-sky-50' : 'text-slate-600'
                      }`}
                    >
                      {letter.soundId}
                    </span>
                    {isFalseFriend && (
                      <span
                        className={`text-[11px] font-bold ${
                          active ? 'text-amber-200' : 'text-rose-600'
                        }`}
                        title="Hati-hati: bentuk mirip Latin, tapi bunyinya beda!"
                      >
                        *
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Zone: Specimen Inspector & Articulation Deck */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
          {/* Friendly Mascot Header */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/images/pokapoka_sticker_friend_1797387793236.jpg"
                alt="Teman Matryoshka Pokapoka"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0"
              />
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums">Huruf #{selectedLetter.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedLetter.categoryLabel}</span>
                </div>
                <h2 className="mt-0.5 text-lg font-extrabold text-slate-900">
                  Namanya: <span className="text-sky-700">{selectedLetter.nameRu}</span>
                </h2>
                <p className="text-xs font-mono text-slate-500">
                  Bunyi: {selectedLetter.soundId} · {selectedLetter.ipa}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleMastered(selectedLetter.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMastered
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-stone-300 text-slate-700 hover:bg-stone-50'
              }`}
            >
              {isMastered ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Sudah Hafal</span>
                </>
              ) : (
                <>
                  <Circle className="w-3.5 h-3.5 text-slate-400" />
                  <span>Tandai Hafal</span>
                </>
              )}
            </button>
          </div>

          {/* Print vs Cursive Specimen Box */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FFFDF8] border border-stone-200 rounded-xl p-4 text-center">
              <p className="text-xs font-semibold text-slate-500 mb-2">Huruf Cetak</p>
              <p className="text-5xl font-extrabold text-slate-900 tracking-tight">
                {selectedLetter.upper} {selectedLetter.lower}
              </p>
            </div>
            <div className="bg-sky-50/50 border border-sky-200 rounded-xl p-4 text-center">
              <p className="text-xs font-semibold text-sky-800 mb-2">Miring / Sambung</p>
              <p className="font-cyrillic-serif italic text-5xl font-semibold text-sky-800 tracking-tight">
                {selectedLetter.upper} {selectedLetter.lower}
              </p>
            </div>
          </div>

          {selectedLetter.cursiveNote && (
            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 leading-relaxed">
              <span className="font-bold">Info Seru Tulisan Sambung: </span>
              {selectedLetter.cursiveNote}
            </div>
          )}

          {/* Audio Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSpeak(selectedLetter.speakSample, 0.95)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>
                {speakingText === selectedLetter.speakSample ? 'Berbunyi...' : 'Dengar Suara'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleSpeak(selectedLetter.speakSample, 0.55)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-stone-300 bg-white hover:bg-stone-50 text-slate-800 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Versi Pelan</span>
            </button>
          </div>

          {/* Articulation & Tips */}
          <div className="space-y-3 text-sm">
            <div>
              <h3 className="font-bold text-slate-900 text-xs mb-1">
                Cara Mengucapkannya
              </h3>
              <p className="text-slate-600 leading-relaxed">{selectedLetter.articulation}</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-xs mb-1">Tips Pokapoka</h3>
              <p className="text-slate-600 leading-relaxed">{selectedLetter.pronunciationTip}</p>
            </div>
          </div>

          {/* Clickable Examples */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <h3 className="text-xs font-bold text-slate-900">
              Contoh Kata Seru (Ketuk untuk Dengar)
            </h3>
            <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
              {selectedLetter.examples.map((ex) => (
                <button
                  key={ex.ru}
                  type="button"
                  onClick={() => handleSpeak(ex.ru, 0.85)}
                  className="w-full px-3.5 py-2.5 bg-white hover:bg-sky-50/50 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                >
                  <div>
                    <span className="font-bold text-slate-900 text-base">{ex.ru}</span>
                    <span className="ml-2 text-xs font-mono text-slate-500">
                      [{ex.translit}]
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-medium text-slate-600">{ex.meaningId}</span>
                    <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Jump to Writing Canvas */}
          <button
            type="button"
            onClick={() => onPracticeWriting(selectedLetter.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-sm font-bold rounded-xl transition-colors cursor-pointer"
          >
            <PenTool className="w-4 h-4" />
            <span>Ayo Coba Tulis Huruf {selectedLetter.upper} {selectedLetter.lower}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
