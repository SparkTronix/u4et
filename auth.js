import bcrypt from 'bcryptjs';

const AUTH_KEY = 'metersAuth';
const SESSION_KEY = 'metersSession';
const DEFAULT_LOGIN = 'admin';
const DEFAULT_PASSWORD = 'admin';

// Получить данные авторизации из хранилища
export const getAuth = () => {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

// Сохранить данные авторизации
const saveAuth = (data) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(data));
};

// Проверка — первый ли это вход (пароль ещё не менялся)
export const isFirstLogin = () => {
  return getAuth() === null;
};

// Вход: возвращает { ok, firstLogin, error }
export const login = async (username, password) => {
  const auth = getAuth();

  // Первый вход — проверяем дефолтные данные
  if (!auth) {
    if (username === DEFAULT_LOGIN && password === DEFAULT_PASSWORD) {
      return { ok: true, firstLogin: true };
    }
    return { ok: false, error: 'Неверный логин или пароль' };
  }

  // Обычный вход
  if (username !== auth.username) {
    return { ok: false, error: 'Неверный логин или пароль' };
  }

  const match = await bcrypt.compare(password, auth.passwordHash);
  if (!match) {
    return { ok: false, error: 'Неверный логин или пароль' };
  }

  setSession();
  return { ok: true, firstLogin: false };
};

// Смена пароля после первого входа
export const changePassword = async (username, newPassword) => {
  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(newPassword, salt);
  saveAuth({ username, passwordHash });
  setSession();
};

// Сессия
export const setSession = () => {
  sessionStorage.setItem(SESSION_KEY, '1');
};

export const isLoggedIn = () => {
  return sessionStorage.getItem(SESSION_KEY) === '1';
};

export const logout = () => {
  sessionStorage.removeItem(SESSION_KEY);
};