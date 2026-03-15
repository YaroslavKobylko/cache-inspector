import { useState, useEffect, useCallback } from 'react';

export interface RequestLog {
  id: string;
  timestamp: Date;
  status: 'success' | 'error';
  statusCode: number;
  latency: number;
  endpoint: string;
}

export type FilterType = 'all' | 'success' | 'error';

export const useRequestLog = () => {
  const [logs, setLogs] = useState<RequestLog[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isSimulating, setIsSimulating] = useState(true);

  // Масив фейкових ендпоінтів для краси
  const endpoints = ['/api/users', '/api/cache/sync', '/api/metrics', '/auth/verify'];

  const triggerMockRequest = useCallback(() => {
    // Імітуємо 80% успішних запитів і 20% помилок
    const isSuccess = Math.random() > 0.2; 
    // Імітуємо затримку від 50мс до 1000мс
    const latency = Math.floor(Math.random() * 950) + 50; 
    const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
    
    const newLog: RequestLog = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date(),
      status: isSuccess ? 'success' : 'error',
      statusCode: isSuccess ? 200 : (Math.random() > 0.5 ? 500 : 403),
      latency,
      endpoint,
    };

    setLogs((prevLogs) => {
      // Додаємо новий лог на початок і залишаємо тільки останні 10
      const updated = [newLog, ...prevLogs];
      return updated.slice(0, 10); 
    });
  }, []);

  // Автоматично генеруємо запити кожні 3 секунди
  useEffect(() => {
    if (!isSimulating) return;
    
    const intervalId = setInterval(() => {
      triggerMockRequest();
    }, 3000);
    
    return () => clearInterval(intervalId);
  }, [isSimulating, triggerMockRequest]);

  // Застосовуємо фільтр
  const filteredLogs = logs.filter(log => filter === 'all' ? true : log.status === filter);

  return {
    logs: filteredLogs,
    filter,
    setFilter,
    isSimulating,
    setIsSimulating,
    triggerMockRequest
  };
};