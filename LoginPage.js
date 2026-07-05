import { useState } from 'react';
import { useTheme } from './ThemeContext';
import { login, changePassword } from './auth';
import { useAuth } from './AuthContext';

export function LoginPage() {
  const t = useTheme();
  const { login: authLogin } = useAuth();

  const [step, setStep] = useState('login'); // 'login' | 'change'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [newPass, setNewPass]   = useState('');
  const [newPass2, setNewPass2] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [showPass, setShowPass] = useState(false);

  const validatePassword = (p) => {
    if (p.length < 8) return 'Минимум 8 символов';
    if (!/[A-Z]/.test(p)) return 'Нужна хотя бы одна заглавная буква';
    if (!/[0-9]/.test(p)) return 'Нужна хотя бы одна цифра';
    return null;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(username, password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }
    if (result.firstLogin) {
      setStep('change');
      return;
    }
    authLogin();
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');

    const validErr = validatePassword(newPass);
    if (validErr) { setError(validErr); return; }
    if (newPass !== newPass2) { setError('Пароли не совпадают'); return; }
    if (newPass === 'admin')  { setError('Нельзя оставить пароль по умолчанию'); return; }

    setLoading(true);
    await changePassword(username, newPass);
    setLoading(false);
    authLogin();
  };

  const s = {
    wrap: {
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: t.bg, padding: 20,
    },
    card: {
      width: '100%', maxWidth: 380,
      background: t.block, borderRadius: 16,
      padding: 32, boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
      display: 'flex', flexDirection: 'column', gap: 20,
    },
    title: { fontSize: 22, fontWeight: 700, color: t.text, textAlign: 'center', margin: 0 },
    sub:   { fontSize: 13, color: t.subtext, textAlign: 'center', lineHeight: 1.5 },
    label: { fontSize: 13, color: t.subtext, marginBottom: 4 },
    input: {
      width: '100%', padding: '10px 12px', borderRadius: 8, fontSize: 14,
      border: `1px solid ${t.border}`, background: t.inputBg ?? t.bg,
      color: t.text, boxSizing: 'border-box', outline: 'none',
    },
    btn: (color) => ({
      width: '100%', padding: '11px', border: 'none', borderRadius: 8,
      cursor: loading ? 'not-allowed' : 'pointer', fontSize: 15,
      fontWeight: 600, background: color, color: '#fff',
      opacity: loading ? 0.7 : 1, transition: 'opacity .2s',
    }),
    error: {
      padding: '10px 14px', borderRadius: 8, fontSize: 13,
      background: '#3a1a1a', color: '#f74f4f',
      border: '1px solid #f74f4f',
    },
    eye: {
      position: 'absolute', right: 10, top: '50%',
      transform: 'translateY(-50%)', cursor: 'pointer',
      color: t.subtext, fontSize: 16, userSelect: 'none',
    },
    field: { display: 'flex', flexDirection: 'column' },
    rel:   { position: 'relative' },
  };

  if (step === 'change') {
    return (
      <div style={s.wrap}>
        <div style={s.card}>
          <div>
            <div style={{ fontSize: 40, textAlign: 'center' }}>🔐</div>
            <h2 style={s.title}>Смена пароля</h2>
          </div>
          <div style={s.sub}>
            Это первый вход в систему.
            <br />Установите надёжный пароль для продолжения.
          </div>

          {/* Требования */}
          <div style={{
            background: t.dark ? '#0a1a2a' : '#f0f4ff',
            borderRadius: 8, padding: '10px 14px',
            fontSize: 12, color: t.subtext, lineHeight: 1.8,
          }}>
            Требования к паролю:
            <ul style={{ margin: '4px 0 0 0', paddingLeft: 18 }}>
              <li>Минимум 8 символов</li>
              <li>Хотя бы одна заглавная буква</li>
              <li>Хотя бы одна цифра</li>
            </ul>
          </div>

          <form onSubmit={handleChangePassword}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            <div style={s.field}>
              <div style={s.label}>Новый пароль</div>
              <div style={s.rel}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={newPass} onChange={e => setNewPass(e.target.value)}
                  style={s.input} placeholder="Введите новый пароль"
                  autoFocus required
                />
                <span style={s.eye} onClick={() => setShowPass(p => !p)}>
                  {showPass ? '🙈' : '👁️'}
                </span>
              </div>
            </div>

            <div style={s.field}>
              <div style={s.label}>Повторите пароль</div>
              <input
                type={showPass ? 'text' : 'password'}
                value={newPass2} onChange={e => setNewPass2(e.target.value)}
                style={s.input} placeholder="Повторите пароль" required
              />
            </div>

            {/* Индикатор надёжности */}
            {newPass && <StrengthBar password={newPass} t={t} />}

            {error && <div style={s.error}>{error}</div>}

            <button type="submit" style={s.btn('#4caf50')}>
              {loading ? 'Сохранение...' : '✅ Сохранить и войти'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        <div>
          <div style={{ fontSize: 40, textAlign: 'center' }}>📟</div>
          <h2 style={s.title}>Учёт показаний</h2>
        </div>

        <form onSubmit={handleLogin}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          <div style={s.field}>
            <div style={s.label}>Логин</div>
            <input
              type="text" value={username}
              onChange={e => setUsername(e.target.value)}
              style={s.input} placeholder="Введите логин"
              autoFocus required autoComplete="username"
            />
          </div>

          <div style={s.field}>
            <div style={s.label}>Пароль</div>
            <div style={s.rel}>
              <input
                type={showPass ? 'text' : 'password'}
                value={password} onChange={e => setPassword(e.target.value)}
                style={s.input} placeholder="Введите пароль"
                required autoComplete="current-password"
              />
              <span style={s.eye} onClick={() => setShowPass(p => !p)}>
                {showPass ? '🙈' : '👁️'}
              </span>
            </div>
          </div>

          {error && <div style={s.error}>{error}</div>}

          <button type="submit" style={s.btn('#4f8ef7')}>
            {loading ? 'Проверка...' : '🔑 Войти'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Индикатор надёжности пароля
function StrengthBar({ password, t }) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
    password.length >= 12,
  ];
  const score = checks.filter(Boolean).length;
  const colors = ['#f74f4f', '#f7a04f', '#f7d74f', '#4caf50', '#4f8ef7'];
  const labels = ['Очень слабый', 'Слабый', 'Средний', 'Надёжный', 'Отличный'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {colors.map((c, i) => (
          <div key={i} style={{
            flex: 1, height: 4, borderRadius: 2,
            background: i < score ? c : (t.dark ? '#333' : '#ddd'),
            transition: 'background .3s',
          }} />
        ))}
      </div>
      <div style={{ fontSize: 11, color: colors[score - 1] ?? t.subtext }}>
        {score > 0 ? labels[score - 1] : 'Введите пароль'}
      </div>
    </div>
  );
}