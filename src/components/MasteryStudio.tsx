import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  DECLENSION_NOUNS,
  FLASHCARDS,
  QUIZ_BANK,
  RUSSIAN_CASES,
  VERB_ASPECT_PAIRS,
} from '../data/curriculum';
import { playFeedbackTone, speakRussian } from '../utils/audio';

export type MasterySubTab = 'kasus' | 'kata_kerja' | 'kuis';

interface MasteryStudioProps {
  initialSubTab?: MasterySubTab;
  masteredFlashcards: string[];
  bestQuizScore: number;
  onToggleFlashcard: (cardId: string, mastered: boolean) => void;
  onRecordQuizResult: (scorePercent: number) => void;
}

const CONJUGATION_TABLE = [
  { pronoun: 'я (saya)', type1: 'чита́ю (-ю/-у)', type2: 'говорю́ (-ю/-у)' },
  { pronoun: 'ты (kamu)', type1: 'чита́ешь (-ешь)', type2: 'говори́шь (-ишь)' },
  { pronoun: 'он / она́ (dia)', type1: 'чита́ет (-ет)', type2: 'говори́т (-ит)' },
  { pronoun: 'мы (kami)', type1: 'чита́ем (-ем)', type2: 'говори́м (-им)' },
  { pronoun: 'вы (Anda/kalian)', type1: 'чита́ете (-ете)', type2: 'говори́те (-ите)' },
  { pronoun: 'они́ (mereka)', type1: 'чита́ют (-ют/-ут)', type2: 'говоря́т (-ят/-ат)' },
];

export function MasteryStudio({
  initialSubTab,
  masteredFlashcards,
  bestQuizScore,
  onToggleFlashcard,
  onRecordQuizResult,
}: MasteryStudioProps) {
  const [subTab, setSubTab] = useState<MasterySubTab>(initialSubTab || 'kasus');

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  // 6 Cases state
  const [selectedCaseId, setSelectedCaseId] = useState(RUSSIAN_CASES[0].id);
  const [selectedNounId, setSelectedNounId] = useState(DECLENSION_NOUNS[0].id);

  const selectedCase =
    RUSSIAN_CASES.find((c) => c.id === selectedCaseId) || RUSSIAN_CASES[0];
  const selectedNoun =
    DECLENSION_NOUNS.find((n) => n.id === selectedNounId) || DECLENSION_NOUNS[0];

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizTrack, setQuizTrack] = useState<'all' | 'huruf' | 'baca' | 'tata_bahasa'>('all');
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredQuestions = useMemo(() => {
    if (quizTrack === 'all') return QUIZ_BANK;
    return QUIZ_BANK.filter((q) => q.track === quizTrack);
  }, [quizTrack]);

  const currentCard = FLASHCARDS[cardIdx];
  const currentQuestion = filteredQuestions[quizIdx] || filteredQuestions[0];

  const handleRestartQuiz = (nextTrack = quizTrack) => {
    setQuizTrack(nextTrack);
    setQuizIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setQuizFinished(false);
  };

  const handleAnswerQuiz = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === currentQuestion.correctIndex;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      playFeedbackTone('correct');
    } else {
      playFeedbackTone('wrong');
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 >= filteredQuestions.length) {
      const finalScore = Math.round((correctCount / filteredQuestions.length) * 100);
      setQuizFinished(true);
      onRecordQuizResult(finalScore);
      playFeedbackTone('complete');
    } else {
      setQuizIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tata Bahasa Santai, Kartu Kata &amp; Kuis Seru
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pahami 6 peran kata dalam kalimat dengan analogi ringan, hafalkan kata baru pakai kartu
            bolak-balik, dan mainkan kuisnya!
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-xl self-start lg:self-auto overflow-x-auto">
          <button
            type="button"
            onClick={() => setSubTab('kasus')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kasus'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            6 Peran Kata (Падежи)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('kata_kerja')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kata_kerja'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kata Kerja &amp; Aspek
          </button>
          <button
            type="button"
            onClick={() => setSubTab('kuis')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kuis'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kartu &amp; Kuis ({bestQuizScore}%)
          </button>
        </div>
      </div>

      {/* SUBTAB 1: 6 RUSSIAN CASES */}
      {subTab === 'kasus' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Case Selector & Detail */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {RUSSIAN_CASES.map((c) => {
                const active = c.id === selectedCase.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-white border-stone-200 text-slate-900 hover:bg-sky-50/50'
                    }`}
                  >
                    <p className="text-xs font-bold truncate">{c.nameId}</p>
                    <p
                      className={`text-[11px] mt-0.5 truncate ${
                        active ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      {c.questions.split('(')[0].trim()}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
              <div className="pb-4 border-b border-stone-100">
                <p className="text-xs font-mono font-semibold text-sky-700">{selectedCase.nameRu}</p>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1">{selectedCase.nameId}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Pertanyaan kunci: <span className="font-bold">{selectedCase.questions}</span>
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-bold text-slate-900">Kapan Dipakai?</p>
                  <p className="text-slate-600 mt-1 leading-relaxed">{selectedCase.functionId}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Kata Depan yang Sering Nempel</p>
                  <p className="text-slate-600 font-mono text-xs mt-1">
                    {selectedCase.prepositions}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-200 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-sky-800">Contoh Kalimat</p>
                  <p className="text-base font-bold text-slate-900 mt-1">
                    {selectedCase.exampleRu}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{selectedCase.exampleId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakRussian(selectedCase.exampleRu, { rate: 0.85 })}
                  className="p-2.5 rounded-xl border border-stone-200 bg-white hover:bg-sky-50 text-sky-700 shrink-0 cursor-pointer"
                  aria-label="Dengarkan contoh kalimat kasus"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Noun Declension Table */}
          <div className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Lihat Perubahan Ujung Kata
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Bayangkan akhiran kata itu seperti &ldquo;topi peran&rdquo;. Pilih benda di bawah
                untuk melihat bagaimana ujung katanya berubah di 6 situasi berbeda!
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {DECLENSION_NOUNS.map((n) => {
                const active = n.id === selectedNoun.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedNounId(n.id)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-[#FFFDF8] border-stone-200 text-slate-700 hover:bg-sky-50'
                    }`}
                  >
                    {n.base} ({n.meaningId})
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span>Kelompok: {selectedNoun.gender}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedNoun.animate ? 'Makhluk Hidup' : 'Benda'}</span>
            </div>

            <div className="border border-stone-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-amber-50/70 border-b border-stone-200 text-xs text-slate-700">
                    <th className="py-2.5 px-3 font-bold">Peran (Kasus)</th>
                    <th className="py-2.5 px-3 font-bold">Satu (Tunggal)</th>
                    <th className="py-2.5 px-3 font-bold">Banyak (Jamak)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {RUSSIAN_CASES.map((c) => {
                    const isRowActive = c.id === selectedCase.id;
                    const pair = selectedNoun.forms[c.id];
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedCaseId(c.id)}
                        className={`transition-colors cursor-pointer ${
                          isRowActive ? 'bg-sky-50/80' : 'hover:bg-stone-50'
                        }`}
                      >
                        <td className="py-2.5 px-3 text-xs font-semibold text-slate-700">
                          {c.nameId.split('(')[0].trim()}
                        </td>
                        <td className="py-2.5 px-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakRussian(pair.sg, { rate: 0.85 });
                            }}
                            className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-sky-700 cursor-pointer"
                          >
                            <span>{pair.sg}</span>
                            <Volume2 className="w-3 h-3 text-slate-400" />
                          </button>
                        </td>
                        <td className="py-2.5 px-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakRussian(pair.pl, { rate: 0.85 });
                            }}
                            className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-sky-700 cursor-pointer"
                          >
                            <span>{pair.pl}</span>
                            <Volume2 className="w-3 h-3 text-slate-400" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: VERB CONJUGATION & ASPECTS */}
      {subTab === 'kata_kerja' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Conjugation Table */}
            <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Akhiran Kata Kerja Sekarang
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Di bahasa Rusia, ujung kata kerja ikut menyesuaikan siapa pelakunya (aku, kamu,
                  dia, kita). Cukup hafalkan dua pola utama ini saja!
                </p>
              </div>

              <div className="border border-stone-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-amber-50/70 border-b border-stone-200 text-xs text-slate-700">
                      <th className="py-2.5 px-3 font-bold">Pelaku</th>
                      <th className="py-2.5 px-3 font-bold">Pola 1 (-ать)</th>
                      <th className="py-2.5 px-3 font-bold">Pola 2 (-ить)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {CONJUGATION_TABLE.map((row) => (
                      <tr key={row.pronoun} className="hover:bg-stone-50">
                        <td className="py-2.5 px-3 font-semibold text-slate-800">{row.pronoun}</td>
                        <td className="py-2.5 px-3 text-sky-700 font-bold">{row.type1}</td>
                        <td className="py-2.5 px-3 text-slate-900 font-bold">{row.type2}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Aspect Pairs */}
            <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Pasangan Kata Kerja: Lagi Proses vs Sudah Beres!
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Ini bagian paling seru di level mahir! Kata kerja Rusia punya pasangan kembar:
                  <strong> Imperfektif</strong> kalau kegiatannya masih berjalan/kebiasaan, dan{' '}
                  <strong>Perfektif</strong> kalau sudah tuntas selesai.
                </p>
              </div>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden">
                {VERB_ASPECT_PAIRS.map((pair) => (
                  <div key={pair.id} className="p-4 bg-white space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">
                        Arti dasar: <span className="text-slate-900 font-bold">{pair.meaningId}</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => speakRussian(pair.impf.exampleRu, { rate: 0.85 })}
                        className="p-3 rounded-xl bg-[#FFFDF8] hover:bg-stone-100/70 border border-stone-200 text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-500">
                            Sedang / Rutin (Imperfektif)
                          </span>
                          <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                        </div>
                        <p className="text-base font-extrabold text-slate-900 mt-1">
                          {pair.impf.inf}{' '}
                          <span className="text-xs font-mono font-normal text-slate-500">
                            ({pair.impf.presentYa})
                          </span>
                        </p>
                        <p className="text-xs text-slate-800 mt-1.5">{pair.impf.exampleRu}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{pair.impf.exampleId}</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => speakRussian(pair.perf.exampleRu, { rate: 0.85 })}
                        className="p-3 rounded-xl bg-sky-50/60 hover:bg-sky-50 border border-sky-200 text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-sky-700">
                            Sudah Tuntas (Perfektif)
                          </span>
                          <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                        </div>
                        <p className="text-base font-extrabold text-sky-950 mt-1">
                          {pair.perf.inf}{' '}
                          <span className="text-xs font-mono font-normal text-sky-700">
                            ({pair.perf.futureYa})
                          </span>
                        </p>
                        <p className="text-xs text-slate-900 mt-1.5">{pair.perf.exampleRu}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{pair.perf.exampleId}</p>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: FLASHCARDS & ADAPTIVE QUIZ */}
      {subTab === 'kuis' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Flashcards */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/src/assets/images/pokapoka_sticker_friend_1797387793236.jpg"
                  alt="Boneka Matryoshka menyemangati belajar"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover border border-stone-200 shrink-0"
                />
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Kartu Kata Bolak-Balik</h2>
                  <p className="text-xs text-slate-500">
                    Ketuk kartu untuk mengintip artinya
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums shrink-0">
                Hafal: {masteredFlashcards.length}/{FLASHCARDS.length}
              </span>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((f) => !f);
                }
              }}
              className="min-h-[230px] p-6 rounded-2xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50/70 transition-colors flex flex-col justify-between cursor-pointer select-none"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  {currentCard.level} · {currentCard.category}
                </span>
                <span className="font-mono tabular-nums">
                  {cardIdx + 1} / {FLASHCARDS.length}
                </span>
              </div>

              {!isFlipped ? (
                <div className="text-center py-6 space-y-2">
                  <p className="text-4xl font-extrabold text-slate-900">
                    {currentCard.ru}
                  </p>
                  <p className="text-xs font-mono text-slate-500">[{currentCard.translit}]</p>
                  <p className="text-xs text-sky-700 font-semibold pt-2 inline-flex items-center gap-1">
                    <RotateCw className="w-3 h-3" />
                    <span>Ketuk untuk membalik kartu</span>
                  </p>
                </div>
              ) : (
                <div className="py-4 space-y-3 text-center">
                  <p className="text-lg font-extrabold text-sky-800">{currentCard.meaningId}</p>
                  <div className="pt-2 border-t border-amber-200/70 text-left space-y-1">
                    <p className="text-xs font-bold text-slate-900">{currentCard.exampleRu}</p>
                    <p className="text-xs text-slate-600">{currentCard.exampleId}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakRussian(currentCard.ru, { rate: 0.88 });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                  <span>Dengar</span>
                </button>

                {masteredFlashcards.includes(currentCard.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Sudah Hafal!</span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
                }}
                className="p-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-slate-700 cursor-pointer"
                aria-label="Kartu sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 flex-1 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    onToggleFlashcard(currentCard.id, false);
                    setIsFlipped(false);
                    setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Ulangi Lagi
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleFlashcard(currentCard.id, true);
                    setIsFlipped(false);
                    setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  Aku Hafal!
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                }}
                className="p-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-slate-700 cursor-pointer"
                aria-label="Kartu berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Comprehensive Quiz */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Kuis Santai Pokapoka</h2>
                <p className="text-xs text-slate-500">
                  Tidak ada nilai jelek—tiap jawaban punya penjelasan ramah untuk membantumu!
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-xl">
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: 'huruf', label: 'Huruf' },
                    { id: 'baca', label: 'Baca' },
                    { id: 'tata_bahasa', label: 'Kasus' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleRestartQuiz(t.id)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      quizTrack === t.id
                        ? 'bg-white text-sky-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {!quizFinished ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Pertanyaan {quizIdx + 1} dari {filteredQuestions.length} · Level{' '}
                    {currentQuestion.level}
                  </span>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums">
                    Benar: {correctCount}
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="text-base font-bold text-slate-900 leading-relaxed">
                    {currentQuestion.prompt}
                  </p>
                  {currentQuestion.audioWord && (
                    <button
                      type="button"
                      onClick={() => speakRussian(currentQuestion.audioWord || '', { rate: 0.85 })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-xs font-bold text-sky-800 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Dengar Suara Petunjuk</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    let style =
                      'bg-[#FFFDF8] border-stone-200 text-slate-800 hover:bg-sky-50/50 hover:border-sky-300';
                    if (selectedOption !== null) {
                      if (isCorrect) {
                        style = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold';
                      } else if (isSelected) {
                        style = 'bg-rose-50 border-rose-300 text-rose-950';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerQuiz(idx)}
                        disabled={selectedOption !== null}
                        className={`w-full px-4 py-3 rounded-xl border text-left text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${style}`}
                      >
                        <span>{opt}</span>
                        {selectedOption !== null && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        )}
                        {selectedOption !== null && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3">
                    <p className="text-xs text-slate-800 leading-relaxed">
                      <span className="font-bold text-slate-900">Cerita Singkatnya: </span>
                      {currentQuestion.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      {quizIdx + 1 >= filteredQuestions.length
                        ? 'Lihat Skor Akhirmu'
                        : 'Pertanyaan Berikutnya →'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-8 text-center space-y-4">
                <p className="text-xs font-bold text-sky-700">Yeay! Kuis Selesai</p>
                <p className="font-mono text-5xl font-extrabold text-slate-900 tabular-nums">
                  {Math.round((correctCount / filteredQuestions.length) * 100)}%
                </p>
                <p className="text-sm text-slate-600">
                  Kamu berhasil menjawab benar {correctCount} dari {filteredQuestions.length} soal.
                  Terus semangat ya!
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleRestartQuiz(quizTrack)}
                    className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Main Kuis Lagi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
