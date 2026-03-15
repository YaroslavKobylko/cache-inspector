import { useState, useCallback, useEffect } from 'react';

export interface CacheItem {
  key: string;
  value: string;
  size: number;
}

export const useCacheInspector = () => {
  const [cacheItems, setCacheItems] = useState<CacheItem[]>([]);

  // Функція для зчитування всього localStorage
  const refreshCache = useCallback(() => {
    const items: CacheItem[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const value = localStorage.getItem(key) || '';
        // Рахуємо приблизний розмір рядка в байтах
        const size = new Blob([value]).size;
        items.push({ key, value, size });
      }
    }
    // Сортуємо, щоб cache_token завжди був зверху для зручності
    items.sort((a, b) => (a.key === 'cache_token' ? -1 : 1));
    setCacheItems(items);
  }, []);

  // Завантажуємо дані при першому рендері
  useEffect(() => {
    refreshCache();
  }, [refreshCache]);

  return {
    cacheItems,
    refreshCache,
  };
};