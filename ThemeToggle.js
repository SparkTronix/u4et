import { useTheme } from './ThemeContext';

export function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button onClick={toggle} style={{
      border: 'none', borderRadius: 20, padding: '6px 14px',
      cursor: 'pointer', fontSize: 18,
      background: dark ? '#e0e0e0' : '#1a1a2e',
      color:      dark ? '#1a1a2e' : '#e0e0e0',
      transition: 'all .3s'
    }}>
      {dark ? '☀️ Светлая' : '🌙 Тёмная'}
    </button>
  );
}