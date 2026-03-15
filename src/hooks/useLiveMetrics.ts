import { useState, useEffect } from 'react';

interface Metrics {
  cpu: number;
  memory: number;
  sessions: number;
}

export const useLiveMetrics = () => {
  const [metrics, setMetrics] = useState<Metrics>({
    cpu: 0,
    memory: 0,
    sessions: 0,
  });
  const [isPaused, setIsPaused] = useState(false);

  // Функція для генерації випадкових даних
  const generateMetrics = () => {
    setMetrics({
      cpu: Math.floor(Math.random() * 100), // 0-100%
      memory: Math.floor(Math.random() * 100), // 0-100%
      sessions: Math.floor(Math.random() * 1000) + 100, // 100-1100 сесій
    });
  };

  useEffect(() => {
    // Генеруємо перші дані одразу при монтуванні
    generateMetrics();

    let intervalId: ReturnType<typeof setInterval>;

    // Запускаємо інтервал кожні 5 секунд, якщо не на паузі [cite: 5, 6]
    if (!isPaused) {
      intervalId = setInterval(() => {
        generateMetrics();
      }, 5000);
    }

    // Очищаємо інтервал при розмонтуванні або зміні isPaused
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPaused]);

  // Утиліта для визначення кольору прогрес-бару залежно від навантаження
  const getProgressColor = (value: number) => {
    if (value < 50) return 'bg-emerald-500';
    if (value < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return {
    metrics,
    isPaused,
    setIsPaused,
    getProgressColor,
  };
};