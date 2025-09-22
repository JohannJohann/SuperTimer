'use client';

import { useState, useEffect } from 'react';
import { useAlarm } from '../contexts/AlarmContext';
import styles from './Clock.module.css';

export default function Clock() {
  const [time, setTime] = useState<Date>(new Date());
  const [isRinging, setIsRinging] = useState<boolean>(false);
  const { alarmTime } = useAlarm();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (alarmTime) {
      const currentHours = time.getHours();
      const currentMinutes = time.getMinutes();
      const currentSeconds = time.getSeconds();
      const alarmHours = alarmTime.getHours();
      const alarmMinutes = alarmTime.getMinutes();

      if (currentHours === alarmHours && currentMinutes === alarmMinutes && currentSeconds === 0 && !isRinging) {
        ring();
      }
    }
  }, [time, alarmTime, isRinging]);

  const ring = () => {
    setIsRinging(true);
    
    // Play alarm sound
    const audio = new Audio('/alarmSound.mp3');
    audio.play().catch(error => {
      console.error('Error playing alarm sound:', error);
    });
    
    setTimeout(() => {
      setIsRinging(false);
      console.log("YES")
      // Stop the alarm sound
      audio.pause();
      audio.currentTime = 0; // Reset to beginning
    }, 10000); // 10 seconds
  };

  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(time);

  return (
    <div className={styles.clockContainer}>
      <div className={`${styles.clock} ${isRinging ? styles.ringing : ''}`}>
        <span className={styles.timeMain}>{hours}:{minutes}</span>
        <span className={styles.timeSeconds}>:{seconds}</span>
      </div>
      <p className={styles.label}>Heure Actuelle</p>
    </div>
  );
}