import { formatCurrency } from '@/lib';
import { cx } from 'class-variance-authority';
import styles from './step.module.css';

interface StepProps {
  prize: number,
  selected?: boolean,
  disabled?: boolean
}

export function Step({ prize, selected = false, disabled = false }: StepProps) {
  return <div className={cx(styles.container, { [styles.selected]: selected, [styles.disabled]: disabled })}>{`${formatCurrency(prize)}`}</div>;
}
