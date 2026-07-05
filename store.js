const KEY = 'metersApp';

export const loadData = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { objects: [], meters: [], readings: [] };
  } catch {
    return { objects: [], meters: [], readings: [] };
  }
};

export const saveData = (data) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};

export const genId = () => Math.random().toString(36).slice(2) + Date.now();

// Экспорт в файл
export const exportData = (data) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  const date = new Date().toISOString().slice(0, 10);
  a.href     = url;
  a.download = `meters_backup_${date}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

// Импорт из файла
export const importData = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        // Проверяем структуру
        if (
          Array.isArray(parsed.objects) &&
          Array.isArray(parsed.meters) &&
          Array.isArray(parsed.readings)
        ) {
          resolve(parsed);
        } else {
          reject(new Error('Неверная структура файла'));
        }
      } catch {
        reject(new Error('Файл повреждён или не является JSON'));
      }
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.readAsText(file);
  });
};