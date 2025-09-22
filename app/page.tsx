import Clock from './components/Clock';
import AlarmConfigurator from './components/AlarmConfigurator';
import { AlarmProvider } from './contexts/AlarmContext';
import styles from './page.module.css';

export default function Home() {
  return (
    <AlarmProvider>
      <div className={styles.pageContainer}>
        <Clock />
        <AlarmConfigurator />
      </div>
    </AlarmProvider>
  );
}
