'use client';

import {
  Letter, Sidebar, Step, Variant,
} from '@/components';
import { useConfig, useGame } from '@/hooks';
import styles from './page.module.css';

export default function Home() {
  const config = useConfig();
  const { currentQuestion, onVariantSelect, selected } = useGame(config);

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.titleContainer}>
          <div className={styles.title}>{currentQuestion.question}</div>
        </div>
        <div className={styles.variantsContainer}>
          {Object.keys(currentQuestion.variants).map((letter) => (
            <Variant key={letter} letter={letter} onSelect={onVariantSelect} type={selected.includes(letter) ? 'selected' : 'default'}>
              <Letter letter={letter} />
              {currentQuestion.variants[letter as keyof typeof currentQuestion.variants]}
            </Variant>
          ))}
        </div>
      </div>
      <Sidebar>
        {config.map((value) => (
          <Step
            key={value.id}
            prize={value.prize}
            selected={value.id === currentQuestion.id}
            disabled={value.prize < currentQuestion.prize}
          />
        ))}
      </Sidebar>
    </div>
  );
}
