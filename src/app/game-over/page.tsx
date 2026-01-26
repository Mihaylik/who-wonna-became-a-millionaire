import Image from 'next/image';
import { ButtonLink } from '@/components';
import { formatCurrency } from '@/lib';
import styles from './page.module.css';
import Hand from '../../../public/hand/hand.svg';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const prizeParam = Number(params.prize || '');

  const prize = prizeParam >= 0 && prizeParam <= 1000000 ? prizeParam : 0;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Image src={Hand} alt="Hand" className={styles.icon} />
        <div className={styles.content}>
          <div className={styles.winTitle}>
            <div className={styles.total}>Total score:</div>
            <div className={styles.winAmount}>{formatCurrency(prize)}</div>
          </div>
          <ButtonLink href="/game" className={styles.startButton}>
            Try Again
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
