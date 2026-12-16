/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppTab } from './data/curriculum';
import { useLearningProgress } from './hooks/useProgress';
import { CurriculumOverview } from './components/CurriculumOverview';
import { AlphabetStudio } from './components/AlphabetStudio';
import { ReadingStudio } from './components/ReadingStudio';
import { WritingStudio } from './components/WritingStudio';
import { MasteryStudio, MasterySubTab } from './components/MasteryStudio';
import { stopRussianSpeech } from './utils/audio';

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'kurikulum', label: 'Beranda' },
  { id: 'huruf', label: 'Huruf' },
  { id: 'baca', label: 'Baca' },
  { id: 'tulis', label: 'Tulis' },
  { id: 'mahir', label: 'Mahir' },
];

function MatryoshkaMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16 3C12 3 9.5 6 9.5 9.8C9.5 11.7 10.2 13 10.5 13.7C8 15.6 6.8 18.8 7.5 22.8C8.2 26.8 11.2 29 16 29C20.8 29 23.8 26.8 24.5 22.8C25.2 18.8 24 15.6 21.5 13.7C21.8 13 22.5 11.7 22.5 9.8C22.5 6 20 3 16 3Z"
        fill="#FB7185"
        stroke="#0F172A"
        strokeWidth="1.75"
      />
      <circle cx="16" cy="9.5" r="4.2" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="14.6" cy="9.2" r="0.7" fill="#0F172A" />
      <circle cx="17.4" cy="9.2" r="0.7" fill="#0F172A" />
      <path
        d="M14.7 11.1C15.4 11.8 16.6 11.8 17.3 11.1"
        stroke="#0F172A"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M10.8 17.2C12.3 16.4 14.1 16 16 16C17.9 16 19.7 16.4 21.2 17.2C21.8 20.8 20.6 25.5 16 25.5C11.4 25.5 10.2 20.8 10.8 17.2Z"
        fill="#38BDF8"
        stroke="#0F172A"
        strokeWidth="1.4"
      />
      <circle cx="16" cy="20.5" r="1.5" fill="#FDE68A" />
    </svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('kurikulum');
  const [writingLetterId, setWritingLetterId] = useState<string | undefined>(undefined);
  const [masterySubTab, setMasterySubTab] = useState<MasterySubTab>('kasus');

  const {
    progress,
    toggleMasteredLetter,
    markLetterWritten,
    markPassageCompleted,
    toggleMasteredFlashcard,
    recordQuizResult,
    resetProgress,
  } = useLearningProgress();

  const handleNavigate = (tab: AppTab, subTab?: string) => {
    stopRussianSpeech();
    if (tab === 'mahir' && subTab) {
      if (subTab === 'kasus' || subTab === 'kata_kerja' || subTab === 'kuis') {
        setMasterySubTab(subTab);
      }
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeWriting = (letterId: string) => {
    stopRussianSpeech();
    setWritingLetterId(letterId);
    setActiveTab('tulis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-slate-800">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single brand element */}
          <button
            type="button"
            onClick={() => handleNavigate('kurikulum')}
            className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MatryoshkaMark />
            <span>Pokapoka</span>
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-sky-600 text-sky-700 font-bold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('mahir', 'kuis')}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              Latihan Seru
            </button>
          </div>
        </div>

        {/* Mobile navigation row inside single compact sticky header */}
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-stone-100 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto bg-[#FFFDF8]"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-sky-100 text-sky-800' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'kurikulum' && (
          <CurriculumOverview
            progress={progress}
            onNavigate={handleNavigate}
            onResetProgress={resetProgress}
          />
        )}

        {activeTab === 'huruf' && (
          <AlphabetStudio
            masteredLetters={progress.masteredLetters}
            onToggleMastered={toggleMasteredLetter}
            onPracticeWriting={handlePracticeWriting}
          />
        )}

        {activeTab === 'baca' && (
          <ReadingStudio
            completedPassages={progress.completedPassages}
            onCompletePassage={markPassageCompleted}
          />
        )}

        {activeTab === 'tulis' && (
          <WritingStudio
            initialLetterId={writingLetterId}
            writtenLetters={progress.writtenLetters}
            onMarkLetterWritten={markLetterWritten}
          />
        )}

        {activeTab === 'mahir' && (
          <MasteryStudio
            initialSubTab={masterySubTab}
            masteredFlashcards={progress.masteredFlashcards}
            bestQuizScore={progress.bestQuizScore}
            onToggleFlashcard={toggleMasteredFlashcard}
            onRecordQuizResult={recordQuizResult}
          />
        )}
      </main>

      {/* Quiet Friendly Footer */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Pokapoka · Teman Belajar Bahasa Rusia yang Ramah untuk Semua Usia</span>
          <span>Progres belajarmu tersimpan otomatis di perangkat ini.</span>
        </div>
      </footer>
    </div>
  );
}
