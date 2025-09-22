'use client';

import { useAlarm } from '../contexts/AlarmContext';
import styles from './AlarmConfigurator.module.css';

export default function AlarmConfigurator() {
  const { alarmTime, setAlarmTime } = useAlarm();

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const timeValue = event.target.value;
    if (timeValue) {
      // Parse the time input (HH:MM format)
      const [hours, minutes] = timeValue.split(':').map(Number);
      
      // Create a new Date object with today's date and the selected time
      const newAlarmTime = new Date();
      newAlarmTime.setHours(hours, minutes, 0, 0);
      
      setAlarmTime(newAlarmTime);
    } else {
      setAlarmTime(null);
    }
  };

  const getCurrentTimeValue = () => {
    if (!alarmTime) return '';
    const hours = alarmTime.getHours().toString().padStart(2, '0');
    const minutes = alarmTime.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <div className={styles.configuratorContainer}>
      <label htmlFor="alarm-time" className={styles.label}>
        Régler l&apos;Alarme :
      </label>
      <input
        id="alarm-time"
        type="time"
        value={getCurrentTimeValue()}
        onChange={handleTimeChange}
        className={styles.timeInput}
      />
      {alarmTime && (
        <p className={styles.alarmDisplay}>
          Alarme réglée pour : {alarmTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      )}
    </div>
  );
}