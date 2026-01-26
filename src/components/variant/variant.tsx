import { cx } from 'class-variance-authority';
import styles from './variant.module.css';

export const variantTypesSVGClass = {
  default: styles.default,
  correct: styles.correct,
  selected: styles.selected,
  wrong: styles.wrong,
} as const;

type VariantTypes = keyof typeof variantTypesSVGClass;

interface VariantProps {
  children: React.ReactNode;
  type?: VariantTypes;
  letter: string;
  onSelect: (letter: string) => void;
}

export function Variant({
  children,
  type = 'default',
  letter,
  onSelect,
}: VariantProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          onSelect(letter);
        }
      }}
      className={cx(styles.container, variantTypesSVGClass[type])}
      onClick={() => onSelect(letter)}
    >
      {children}
    </div>
  );
}
