import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Play, Square, Volume2 } from 'lucide-react';
import {
  READING_PASSAGES,
  READING_RULES,
  SYLLABLE_CONSONANTS,
  VOWEL_PAIRS,
} from '../data/curriculum';
import { playFeedbackTone, speakRussian, stopRussianSpeech } from '../utils/audio';

interface ReadingStudioProps {
  completedPassages: string[];
  onCompletePassage: (passageId: string) => void;
}

type ReadingSubTab = 'suku_kata' | 'aturan' | 'bacaan';

export function ReadingStudio({
  completedPassages,
  onCompletePassage,
}: ReadingStudioProps) {
  const [subTab, setSubTab] = useState<ReadingSubTab>('suku_kata');

  // Syllable Matrix state
  const [selectedConsonant, setSelectedConsonant] = useState(SYLLABLE_CONSONANTS[0]);
  const [activeSyllableInfo, setActiveSyllableInfo] = useState<{
    text: string;
    sound: string;
    type: 'Keras' | 'Lunak';
  }>({
    text: 'МА',
    sound: 'ma',
    type: 'Keras',
  });

  // Graded Passages state
  const [passageIndex, setPassageIndex] = useState(0);
  const [showStress, setShowStress] = useState(true);
  const [showTranslit, setShowTranslit] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentPassage = READING_PASSAGES[passageIndex];
  const isPassageCompleted = completedPassages.includes(currentPassage.id);

  const handlePlaySyllable = (
    syllableText: string,
    approxSound: string,
    type: 'Keras' | 'Lunak'
  ) => {
    setActiveSyllableInfo({ text: syllableText, sound: approxSound, type });
    speakRussian(syllableText.toLowerCase(), { rate: 0.78 });
  };

  const handlePlayFullPassage = () => {
    if (isPlayingAll) {
      stopRussianSpeech();
      setIsPlayingAll(false);
      return;
    }
    const fullText = currentPassage.sentences.map((s) => s.ruPlain).join(' ');
    speakRussian(fullText, {
      rate: speechRate,
      onStart: () => setIsPlayingAll(true),
      onEnd: () => setIsPlayingAll(false),
    });
  };

  const handleSelectAnswer = (idx: number) => {
    setSelectedOption(idx);
    if (idx === currentPassage.question.correctIndex) {
      playFeedbackTone('correct');
      onCompletePassage(currentPassage.id);
    } else {
      playFeedbackTone('wrong');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Belajar Membaca dengan Santai
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Gabungkan huruf jadi suku kata, intip 4 rahasia cara baca orang Rusia, lalu nikmati
            cerita pendek dari pemula hingga mahir!
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-xl self-start lg:self-auto overflow-x-auto">
          <button
            type="button"
            onClick={() => setSubTab('suku_kata')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'suku_kata'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Main Suku Kata
          </button>
          <button
            type="button"
            onClick={() => setSubTab('aturan')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'aturan'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Rahasia Cara Baca
          </button>
          <button
            type="button"
            onClick={() => setSubTab('bacaan')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'bacaan'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. Cerita Bertingkat ({completedPassages.length}/{READING_PASSAGES.length})
          </button>
        </div>
      </div>

      {/* SUBTAB 1: SYLLABLE MATRIX */}
      {subTab === 'suku_kata' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Consonant Picker & Matrix */}
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-3">
                Pilih Salah Satu Huruf Konsonan
              </h2>
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
                {SYLLABLE_CONSONANTS.map((c) => {
                  const active = c.char === selectedConsonant.char;
                  return (
                    <button
                      key={c.char}
                      type="button"
                      onClick={() => {
                        setSelectedConsonant(c);
                        handlePlaySyllable(`${c.char}А`, `${c.sound}a`, 'Keras');
                      }}
                      className={`py-2.5 rounded-xl border text-center text-xl font-extrabold transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : 'bg-[#FFFDF8] border-stone-200 text-slate-900 hover:bg-sky-50'
                      }`}
                    >
                      {c.char}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Bandingkan Bunyi Keras &amp; Lembut (Ketuk kotak untuk dengar!)</span>
                <span className="font-mono font-semibold text-sky-700">
                  Huruf: {selectedConsonant.char}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {VOWEL_PAIRS.map((vp) => {
                  const hardSyllable = `${selectedConsonant.char}${vp.hard.toLowerCase()}`;
                  const softSyllable = `${selectedConsonant.char}${vp.soft.toLowerCase()}`;
                  const hardApprox = `${selectedConsonant.sound}${vp.hardSound}`;
                  const softApprox = `${selectedConsonant.sound}${vp.softSound}`;

                  return (
                    <div
                      key={vp.label}
                      className="border border-stone-200 rounded-2xl overflow-hidden bg-stone-50/40"
                    >
                      <div className="px-3 py-1.5 bg-amber-50/80 border-b border-stone-200 text-[11px] font-bold text-amber-900 text-center">
                        {vp.label}
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePlaySyllable(hardSyllable, hardApprox, 'Keras')}
                        className="w-full p-3.5 bg-white hover:bg-sky-50/60 border-b border-stone-100 text-center transition-colors cursor-pointer"
                      >
                        <p className="text-[11px] text-slate-500">Tegas</p>
                        <p className="text-2xl font-extrabold text-slate-900 mt-0.5">
                          {hardSyllable}
                        </p>
                        <p className="text-xs font-mono text-slate-500 mt-0.5">[{hardApprox}]</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePlaySyllable(softSyllable, softApprox, 'Lunak')}
                        className="w-full p-3.5 bg-white hover:bg-sky-50/60 text-center transition-colors cursor-pointer"
                      >
                        <p className="text-[11px] text-sky-700 font-semibold">Lembut</p>
                        <p className="text-2xl font-extrabold text-sky-700 mt-0.5">
                          {softSyllable}
                        </p>
                        <p className="text-xs font-mono text-sky-700 mt-0.5">[{softApprox}]</p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Active Syllable Concept Inspector */}
          <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
            <div className="text-xs text-slate-500 font-semibold">
              Suku Kata Pilihanmu
            </div>

            <div className="p-6 bg-sky-50/60 border border-sky-200 rounded-2xl text-center">
              <p className="text-xs font-bold text-sky-800 mb-1">
                Nada {activeSyllableInfo.type === 'Keras' ? 'Tegas' : 'Lembut'}
              </p>
              <p className="text-6xl font-extrabold text-slate-900">
                {activeSyllableInfo.text}
              </p>
              <p className="mt-2 text-sm font-mono font-semibold text-sky-700">
                Dibaca: [{activeSyllableInfo.sound}]
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                speakRussian(activeSyllableInfo.text.toLowerCase(), { rate: 0.75 })
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Dengar Bunyi Suku Kata</span>
            </button>

            <div className="text-sm text-slate-600 leading-relaxed space-y-2 pt-2 border-t border-stone-100">
              <p className="font-bold text-slate-900 text-xs">
                Kenapa bunyinya ada yang Tegas &amp; Lembut?
              </p>
              <p>
                Bayangkan 10 vokal Rusia itu punya dua tim: tim tegas (А, О, У, Э, Ы) dan tim
                lembut (Я, Ё, Ю, Е, И). Vokal lembut membuat lidah tersenyum sedikit ke atas
                sehingga suaranya terdengar halus!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: GOLDEN READING RULES */}
      {subTab === 'aturan' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {READING_RULES.map((rule) => (
            <div
              key={rule.id}
              className="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-bold text-sky-700">Rahasia {rule.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>Trik Mudah Membaca</span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">{rule.title}</h2>
                <p className="text-sm font-semibold text-sky-900">{rule.summary}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{rule.detail}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-stone-100">
                <p className="text-xs font-bold text-slate-500">
                  Ketuk contoh di bawah untuk dengar pengucapan aslinya:
                </p>
                <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
                  {rule.examples.map((ex) => (
                    <button
                      key={ex.written}
                      type="button"
                      onClick={() => speakRussian(ex.written, { rate: 0.85 })}
                      className="w-full p-3 bg-white hover:bg-sky-50/50 text-left transition-colors cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-slate-900">{ex.written}</span>
                          <span className="text-slate-400">→</span>
                          <span className="font-mono text-xs font-bold text-sky-700">
                            {ex.spoken}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-slate-600">{ex.meaningId}</span>
                          <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">{ex.note}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 3: GRADED READING PASSAGES */}
      {subTab === 'bacaan' && (
        <div className="space-y-6">
          {/* Level Selector + Reading Controls */}
          <div className="bg-white border border-stone-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {READING_PASSAGES.map((p, idx) => {
                const active = idx === passageIndex;
                const done = completedPassages.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      stopRussianSpeech();
                      setIsPlayingAll(false);
                      setPassageIndex(idx);
                      setSelectedOption(null);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-600 text-white'
                        : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                    }`}
                  >
                    <span>{p.level}</span>
                    {done && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-emerald-600'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowStress((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  showStress
                    ? 'bg-rose-50 border-rose-200 text-rose-800'
                    : 'bg-white border-stone-300 text-slate-700'
                }`}
              >
                {showStress ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>Tanda Tekanan</span>
              </button>

              <button
                type="button"
                onClick={() => setShowTranslit((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  showTranslit
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : 'bg-white border-stone-300 text-slate-700'
                }`}
              >
                <span>Cara Baca Latin</span>
              </button>

              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  showTranslation
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : 'bg-white border-stone-300 text-slate-700'
                }`}
              >
                <span>Arti Indonesia</span>
              </button>

              <button
                type="button"
                onClick={() => setSpeechRate((r) => (r === 0.9 ? 0.65 : 0.9))}
                className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border border-stone-300 bg-white text-slate-700 hover:bg-stone-50 cursor-pointer tabular-nums"
              >
                {speechRate === 0.9 ? 'Kecepatan: Normal' : 'Kecepatan: Pelan'}
              </button>
            </div>
          </div>

          {/* Reading Stage Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sentences Reader */}
            <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{currentPassage.level}</span>
                    {isPassageCompleted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Sudah Dibaca!</span>
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    {showStress
                      ? currentPassage.titleRu
                      : currentPassage.titleRu.replace(/\u0301/g, '')}
                  </h2>
                  {showTranslation && (
                    <p className="text-sm text-slate-500 mt-0.5">{currentPassage.titleId}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handlePlayFullPassage}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlayingAll ? (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      <span>Berhenti</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Bacakan Cerita</span>
                    </>
                  )}
                </button>
              </div>

              <div className="divide-y divide-stone-100">
                {currentPassage.sentences.map((s, idx) => (
                  <div
                    key={s.ruPlain}
                    className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="text-lg font-bold text-slate-900 leading-relaxed">
                        <span className="text-xs font-mono text-slate-400 mr-2 tabular-nums">
                          {idx + 1}.
                        </span>
                        {showStress ? s.ruStressed : s.ruPlain}
                      </p>
                      {showTranslit && (
                        <p className="text-xs font-mono text-sky-700 pl-5">{s.translit}</p>
                      )}
                      {showTranslation && (
                        <p className="text-sm text-slate-600 pl-5">{s.idText}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => speakRussian(s.ruPlain, { rate: speechRate })}
                      className="p-2.5 rounded-xl border border-stone-200 bg-[#FFFDF8] hover:bg-sky-50 hover:border-sky-300 text-slate-700 hover:text-sky-700 transition-colors shrink-0 cursor-pointer"
                      aria-label={`Dengarkan kalimat ${idx + 1}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Cute Matryoshka Reading Scene + Mini Quiz */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
                <div className="aspect-[4/3] bg-amber-50 overflow-hidden">
                  <img
                    src="/src/assets/images/pokapoka_matryoshka_reading_1797387795557.jpg"
                    alt="Tiga boneka Matryoshka sedang membaca buku cerita bersama di dekat jendela"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 border-t border-stone-100">
                  <p className="text-xs font-bold text-slate-900">Teman Baca Pokapoka</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {currentPassage.summary} Coba matikan &ldquo;Cara Baca Latin&rdquo; kapan pun
                    kamu merasa siap membaca huruf Kiril langsung!
                  </p>
                </div>
              </div>

              {/* Comprehension Check */}
              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
                <div>
                  <p className="text-xs font-bold text-sky-700">Tebak Isi Cerita</p>
                  <p className="text-sm font-bold text-slate-900 mt-1">
                    {currentPassage.question.prompt}
                  </p>
                </div>

                <div className="space-y-2">
                  {currentPassage.question.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentPassage.question.correctIndex;
                    let btnClass =
                      'bg-[#FFFDF8] border-stone-200 text-slate-800 hover:bg-sky-50/50 hover:border-sky-300';
                    if (selectedOption !== null) {
                      if (isCorrect) {
                        btnClass = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold';
                      } else if (isSelected) {
                        btnClass = 'bg-rose-50 border-rose-300 text-rose-900';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectAnswer(idx)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${btnClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-slate-800 leading-relaxed">
                    <span className="font-bold">
                      {selectedOption === currentPassage.question.correctIndex
                        ? 'Pintar sekali! '
                        : 'Yuk kita cek lagi: '}
                    </span>
                    {currentPassage.question.explanation}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
