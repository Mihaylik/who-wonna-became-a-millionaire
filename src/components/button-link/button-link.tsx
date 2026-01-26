import Link from 'next/link';
import { cx } from 'class-variance-authority';
import styles from './button-link.module.css';

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function ButtonLink({ href, children, className = '' }: ButtonLinkProps) {
  return (
    <Link href={href} className={cx(styles.button, className)}>
      {children}
    </Link>
  );
}
