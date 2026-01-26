import styles from './letter.module.css';

interface LetterProps {
  letter: string;
}

export function Letter({ letter }: LetterProps) {
  return <div className={styles.latter}>{letter}</div>;
}
