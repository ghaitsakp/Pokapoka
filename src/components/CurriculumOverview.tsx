import { ArrowRight, BookOpen, CheckCircle2, Heart, PenTool, RotateCcw, Smile, Star } from 'lucide-react';
import { AppTab, CURRICULUM_STAGES, READING_PASSAGES } from '../data/curriculum';
import { CYRILLIC_ALPHABET } from '../data/cyrillic';
import { LearningProgress } from '../hooks/useProgress';

interface CurriculumOverviewProps {
  progress: LearningProgress;
  onNavigate: (tab: AppTab, subTab?: string) => void;
  onResetProgress: () => void;
}

export function CurriculumOverview({
  progress,
  onNavigate,
  onResetProgress,
}: CurriculumOverviewProps) {
  const totalLetters = CYRILLIC_ALPHABET.length;
  const totalPassages = READING_PASSAGES.length;

  const overallPercent = Math.round(
    (progress.masteredLetters.length / totalLetters) * 40 +
      (progress.writtenLetters.length / totalLetters) * 25 +
      (progress.completedPassages.length / totalPassages) * 20 +
      (progress.bestQuizScore / 100) * 15
  );

  return (
    <div className="space-y-10">
      {/* Hero Two-Column Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-700">
              <span>Ramah Anak, Remaja &amp; Dewasa</span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span className="text-slate-500">Belajar Pelan Tanpa Stres</span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span className="text-slate-500">Audio &amp; Gambar Interaktif</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Belajar Bahasa Rusia Jadi Ringan, Lucu, dan Menyenangkan
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Selamat datang di <strong className="text-slate-800">Pokapoka</strong>! Tidak perlu
              takut dengan huruf Kiril. Bersama Misha dan boneka Matryoshka, kita belajar langkah
              demi langkah mulai dari mengenal 33 huruf unik, cara baca yang enak didengar, latihan
              menggambar huruf, sampai mahir merangkai kalimat sendiri.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('huruf')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Yuk Kenalan dengan Huruf Kiril</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>Kemajuanmu:</span>
              <span className="font-mono font-bold text-sky-700 tabular-nums">
                {overallPercent}%
              </span>
              {overallPercent > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                  title="Atur ulang progres belajar"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulang</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Cute Bear & Matryoshka Hero Visual */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-stone-200 bg-amber-50 min-h-[280px]">
          <img
            src="/src/assets/images/pokapoka_mascot_hero_1797387794739.jpg"
            alt="Beruang kecil Misha dan boneka Matryoshka belajar balok huruf Kiril"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent flex items-end p-6">
            <div className="text-white space-y-1">
              <p className="text-lg font-bold">
                Приве́т! Aku Misha, teman belajarmu!
              </p>
              <p className="text-xs text-slate-100 leading-relaxed">
                Satu huruf sehari saja sudah hebat. Yuk kita mulai pelan-pelan!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Cozy KPI Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-sky-800">Huruf Dikenal</p>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              {progress.masteredLetters.length} / {totalLetters}
            </p>
            <p className="mt-1 text-xs text-slate-600">Alfabet Kiril ceria</p>
          </div>
          <Smile className="w-5 h-5 text-sky-600 shrink-0" />
        </div>

        <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-amber-900">Jago Menulis</p>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              {progress.writtenLetters.length} / {totalLetters}
            </p>
            <p className="mt-1 text-xs text-slate-600">Coretan di kanvas</p>
          </div>
          <PenTool className="w-5 h-5 text-amber-600 shrink-0" />
        </div>

        <div className="bg-rose-50/70 border border-rose-200/80 rounded-2xl p-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-rose-900">Cerita Dibaca</p>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              {progress.completedPassages.length} / {totalPassages}
            </p>
            <p className="mt-1 text-xs text-slate-600">Bacaan seru bertahap</p>
          </div>
          <Heart className="w-5 h-5 text-rose-500 shrink-0" />
        </div>

        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-emerald-900">Skor Kuis Terbaik</p>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              {progress.bestQuizScore}%
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {progress.quizzesCompleted} kali main kuis
            </p>
          </div>
          <Star className="w-5 h-5 text-emerald-600 shrink-0" />
        </div>
      </section>

      {/* 5-Stage Friendly Roadmap */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Petualangan Belajar 5 Langkah
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Mulai dari Langkah 01 kalau kamu baru pertama kali, atau lompat ke bagian mana saja
              sesuai mood belajarmu!
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            5 Tahap Santai · Pemula → Mahir
          </span>
        </div>

        <div className="space-y-3">
          {CURRICULUM_STAGES.map((stage, idx) => {
            const isStageDone =
              (idx === 0 && progress.masteredLetters.length >= 20) ||
              (idx === 1 && progress.completedPassages.length >= 2) ||
              (idx === 2 && progress.writtenLetters.length >= 15) ||
              (idx === 4 && progress.bestQuizScore >= 75);

            return (
              <div
                key={stage.id}
                className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 hover:border-sky-300 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-sky-700 tabular-nums">
                      Langkah {stage.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{stage.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>Sekitar {stage.estimatedMinutes} menit</span>
                    {isStageDone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Hebat, Sudah Lancar!</span>
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{stage.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{stage.subtitle}</p>

                  <p className="text-xs text-slate-500 pt-1">
                    Isi materi: {stage.topics.join(' · ')}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate(stage.targetTab, stage.targetSubTab)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-sky-200 bg-sky-50 hover:bg-sky-600 hover:text-white hover:border-sky-600 text-sky-800 text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Yuk Mulai</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
