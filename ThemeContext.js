import { createContext, useContext, useState } from 'react';

const ThemeCtx = createContext();
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') === 'dark'
  );

  const toggle = () => {
    setDark(d => {
      localStorage.setItem('theme', !d ? 'dark' : 'light');
      return !d;
    });
  };

  const t = {
    dark,
    toggle,
    bg:       dark ? '#1a1a2e' : '#f0f2ff',
    card:     dark ? '#16213e' : '#ffffff',
    block:    dark ? '#0f3460' : '#f8f9ff',
    text:     dark ? '#e0e0e0' : '#333333',
    subtext:  dark ? '#888'    : '#888888',
    border:   dark ? '#2a2a4a' : '#dddddd',
    input:    dark ? '#1a1a3e' : '#ffffff',
    btnPri:   '#4f8ef7',
    btnDang:  dark ? '#3a1a1a' : '#fee',
    btnDangC: '#cc0000',
    btnSec:   dark ? '#1a2a4a' : '#eef2ff',
    btnSecC:  '#4f8ef7',
  };

  return (
    <ThemeCtx.Provider value={t}>
      <div style={{ background: t.bg, minHeight: '100vh', color: t.text }}>
        {children}
      </div>
    </ThemeCtx.Provider>
  );
}