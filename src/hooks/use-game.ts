'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Config } from '@/types';

export const useGame = (config: Config) => {
  const router = useRouter();

  const [currentQuestionNumber, setCurrentQuestionNumber] = useState(0);
  const currentQuestion = config[currentQuestionNumber];

  const [selected, setSelected] = useState<string[]>([]);

  const [prize, setPrize] = useState(0);

  useEffect(() => {
    if (selected.length === currentQuestion.correctAnswers.length) {
      if (
        currentQuestion.correctAnswers.every((value) => selected.includes(value))
      ) {
        if (currentQuestionNumber + 1 === config.length) {
          router.push(`/game-over?prize=${currentQuestion.prize}`);
          return;
        }
        setPrize(currentQuestion.prize);
        setCurrentQuestionNumber(currentQuestionNumber + 1);
        setSelected([]);
      } else {
        router.push(`/game-over?prize=${prize}`);
      }
    }
  }, [selected, currentQuestion, currentQuestionNumber, router, prize, config.length]);

  const onVariantSelect = (letter: string) => {
    if (
      !selected.includes(letter)
      && selected.length < currentQuestion.correctAnswers.length
    ) {
      setSelected([...selected, letter]);
    }
  };

  return {
    currentQuestion,
    onVariantSelect,
    selected,
  };
};
