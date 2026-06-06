const KEYS = {
  logs: 'metal_logs',
  tasks: 'metal_tasks',
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('localStorage write error', e);
  }
}

function getLogs() { return loadJSON(KEYS.logs, []); }

function addLog(entry) {
  const logs = getLogs();
  logs.unshift({ ...entry, id: Date.now(), date: new Date().toLocaleDateString('ru-RU') });
  saveJSON(KEYS.logs, logs);
}

function getTodayStats() {
  const today = new Date().toLocaleDateString('ru-RU');
  const logs = getLogs().filter(l => l.date === today);
  const tons = Math.round(logs.reduce((s, l) => s + (l.netto || 0), 0)) / 1000;
  const revenue = Math.round(logs.reduce((s, l) => s + (l.sum || 0), 0));
  const count = logs.length;
  const avgPrice = count > 0 ? Math.round(logs.reduce((s, l) => s + (l.price || 0), 0) / count) : 0;
  return { tons: tons.toFixed(2), revenue: Math.round(revenue / 1000), count, avgPrice };
}

function getTasks() { return loadJSON(KEYS.tasks, defaultTasks()); }

function saveTasks(tasks) { saveJSON(KEYS.tasks, tasks); }

function defaultTasks() {
  return [
    { id: 1, text: 'Провести повторный инструктаж ТБ с приёмщиками', priority: 'срочно', done: false },
    { id: 2, text: 'Выставить счёт покупателю МеталлТрейд', priority: 'срочно', done: false },
    { id: 3, text: 'Заказать СИЗ: перчатки 50 пар, каски 10 шт', priority: 'сегодня', done: false },
    { id: 4, text: 'Проверить KPI приёмщиков за неделю', priority: 'сегодня', done: false },
    { id: 5, text: 'Переговорить с новым поставщиком по условиям', priority: 'план', done: false },
  ];
}
