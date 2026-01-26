'use client';

import { cx } from 'class-variance-authority';
import { useState } from 'react';
import styles from './sidebar.module.css';

interface SidebarProps {
  children: React.ReactNode
}

export function Sidebar({ children }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" className={cx(styles.menu, { [styles.iconClose]: isOpen })} aria-label="burger" onClick={() => setIsOpen(!isOpen)} />
      <div className={cx(styles.sidebar, { [styles.sidebarOpen]: isOpen })}>{children}</div>
    </>
  );
}
