import Image from 'next/image';
import { ButtonLink } from '@/components';
import styles from './page.module.css';
import Hand from '../../public/hand/hand.svg';

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Image src={Hand} alt="Hand" className={styles.icon} />
        <div className={styles.content}>
          <div className={styles.appTitle}>Who wants to be a millionaire?</div>
          <ButtonLink href="/game" className={styles.startButton}>
            Start
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
