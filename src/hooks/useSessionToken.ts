import { useState, useEffect, useCallback } from 'react';
import { formatDistanceStrict, format } from 'date-fns';

interface TokenData {
  value: string;
  createdAt: number;
}

const generateHexToken = () => {
  return Array.from({ length: 32 })
    .map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0'))
    .join('');
};

export const useSessionToken = () => {
  const [tokenData, setTokenData] = useState<TokenData | null>(null);
  const [uptime, setUptime] = useState<string>('0s');

  const initializeToken = useCallback(() => {
    const storedToken = localStorage.getItem('cache_token');
    const storedTime = localStorage.getItem('cache_token_created_at');

    if (storedToken && storedTime) {
      setTokenData({
        value: storedToken,
        createdAt: parseInt(storedTime, 10),
      });
    } else {
      const newToken = generateHexToken();
      const now = Date.now();
      
      localStorage.setItem('cache_token', newToken);
      localStorage.setItem('cache_token_created_at', now.toString());
      
      setTokenData({ value: newToken, createdAt: now });
    }
  }, []);

  useEffect(() => {
    initializeToken();
  }, [initializeToken]);

  useEffect(() => {
    if (!tokenData) return;

    const intervalId = setInterval(() => {
      const distance = formatDistanceStrict(tokenData.createdAt, Date.now());
      setUptime(distance);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [tokenData]);

  const renewToken = () => {
    localStorage.removeItem('cache_token');
    localStorage.removeItem('cache_token_created_at');
    initializeToken();
  };

  return {
    token: tokenData?.value || 'Завантаження...',
    createdAtFormatted: tokenData ? format(tokenData.createdAt, 'HH:mm:ss dd.MM.yyyy') : '',
    uptime,
    renewToken
  };
};