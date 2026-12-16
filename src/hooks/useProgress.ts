import { useState, useEffect, useCallback } from 'react';

export interface LearningProgress {
  masteredLetters: string[];
  writtenLetters: string[];
  completedPassages: string[];
  masteredFlashcards: string[];
  bestQuizScore: number;
  quizzesCompleted: number;
}

const STORAGE_KEY = 'pokapoka_ru_progress_v1';
const LEGACY_STORAGE_KEY = 'azbuka_ru_progress_v1';

const DEFAULT_PROGRESS: LearningProgress = {
  masteredLetters: [],
  writtenLetters: [],
  completedPassages: [],
  masteredFlashcards: [],
  bestQuizScore: 0,
  quizzesCompleted: 0,
};

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!saved) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(saved) as Partial<LearningProgress>;
      return {
        masteredLetters: Array.isArray(parsed.masteredLetters) ? parsed.masteredLetters : [],
        writtenLetters: Array.isArray(parsed.writtenLetters) ? parsed.writtenLetters : [],
        completedPassages: Array.isArray(parsed.completedPassages) ? parsed.completedPassages : [],
        masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : [],
        bestQuizScore: typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : 0,
        quizzesCompleted: typeof parsed.quizzesCompleted === 'number' ? parsed.quizzesCompleted : 0,
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  const toggleMasteredLetter = useCallback((letterId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredLetters.includes(letterId);
      return {
        ...prev,
        masteredLetters: exists
          ? prev.masteredLetters.filter((id) => id !== letterId)
          : [...prev.masteredLetters, letterId],
      };
    });
  }, []);

  const markLetterWritten = useCallback((letterId: string) => {
    setProgress((prev) => {
      if (prev.writtenLetters.includes(letterId)) return prev;
      return {
        ...prev,
        writtenLetters: [...prev.writtenLetters, letterId],
      };
    });
  }, []);

  const markPassageCompleted = useCallback((passageId: string) => {
    setProgress((prev) => {
      if (prev.completedPassages.includes(passageId)) return prev;
      return {
        ...prev,
        completedPassages: [...prev.completedPassages, passageId],
      };
    });
  }, []);

  const toggleMasteredFlashcard = useCallback((cardId: string, mastered: boolean) => {
    setProgress((prev) => {
      const exists = prev.masteredFlashcards.includes(cardId);
      if (mastered && !exists) {
        return { ...prev, masteredFlashcards: [...prev.masteredFlashcards, cardId] };
      }
      if (!mastered && exists) {
        return { ...prev, masteredFlashcards: prev.masteredFlashcards.filter((id) => id !== cardId) };
      }
      return prev;
    });
  }, []);

  const recordQuizResult = useCallback((scorePercent: number) => {
    setProgress((prev) => ({
      ...prev,
      bestQuizScore: Math.max(prev.bestQuizScore, scorePercent),
      quizzesCompleted: prev.quizzesCompleted + 1,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    progress,
    toggleMasteredLetter,
    markLetterWritten,
    markPassageCompleted,
    toggleMasteredFlashcard,
    recordQuizResult,
    resetProgress,
  };
}
