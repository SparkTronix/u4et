import { useState } from 'react';
import { AppProvider, useApp } from './AppContext';
import { ThemeProvider, useTheme } from './ThemeContext';
import { AuthProvider, useAuth } from './AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { Modal } from './Modal';
import { ObjectForm } from './ObjectForm';
import { ObjectBlock } from './ObjectBlock';
import { BackupModal } from './BackupModal';
import { LoginPage } from './LoginPage';

function Main() {
  const { objects } = useApp();
  const { logout } = useAuth();
  const t = useTheme();
  const [addObj, setAddObj]       = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);
  const [year, setYear] = useState(currentYear);

  return (
    <div style={{ maxWidth:900, margin:'0 auto', padding:20, fontFamily:'sans-serif' }}>
      <div style={{
        display:'flex', justifyContent:'space-between',
        alignItems:'center', marginBottom:24, flexWrap:'wrap', gap:12
      }}>
        <h2 style={{ margin:0, color: t.text }}>📟 Учёт показаний</h2>
        <div style={{ display:'flex', gap:10, alignItems:'center', flexWrap:'wrap' }}>

          <div style={{ display:'flex', gap:4 }}>
            {years.map(y => (
              <button key={y} onClick={() => setYear(y)} style={{
                border:'none', borderRadius:6, padding:'6px 12px',
                cursor:'pointer', fontSize:13, transition:'all .2s',
                background: y === year ? t.btnPri : (t.dark ? '#1a2a4a' : '#eee'),
                color:      y === year ? '#fff'   : t.text
              }}>{y}</button>
            ))}
          </div>

          <ThemeToggle />

          <button onClick={() => setBackupOpen(true)} style={{
            border:'none', borderRadius:8, padding:'6px 14px',
            cursor:'pointer', fontSize:14, fontWeight:600,
            background: t.dark ? '#1a2a4a' : '#eee',
            color: t.text, display:'flex', alignItems:'center', gap:6
          }}>
            💾 Резервная копия
          </button>

          <button onClick={() => setAddObj(true)} style={{
            padding:'8px 18px', background: t.btnPri,
            color:'#fff', border:'none', borderRadius:8,
            cursor:'pointer', fontSize:14
          }}>+ Объект</button>

          {/* Кнопка выхода */}
          <button onClick={logout} style={{
            padding:'8px 14px', border:'none', borderRadius:8,
            cursor:'pointer', fontSize:14, fontWeight:600,
            background: '#f74f4f', color: '#fff',
            display:'flex', alignItems:'center', gap:6
          }}>
            🚪 Выйти
          </button>

        </div>
      </div>

      {objects.length === 0
        ? <EmptyState onAdd={() => setAddObj(true)} />
        : objects.map(o => <ObjectBlock key={o.id} obj={o} year={year} />)
      }

      {addObj && (
        <Modal title="Новый объект" onClose={() => setAddObj(false)}>
          <ObjectForm onClose={() => setAddObj(false)} />
        </Modal>
      )}

      {backupOpen && (
        <Modal title="💾 Резервные копии" onClose={() => setBackupOpen(false)}>
          <BackupModal onClose={() => setBackupOpen(false)} />
        </Modal>
      )}
    </div>
  );
}

function EmptyState({ onAdd }) {
  const t = useTheme();
  return (
    <div style={{ textAlign:'center', marginTop:80, color: t.subtext }}>
      <div style={{ fontSize:60 }}>🏠</div>
      <p>Нет объектов. Добавьте первый!</p>
      <button onClick={onAdd} style={{
        padding:'8px 18px', background: t.btnPri,
        color:'#fff', border:'none', borderRadius:8,
        cursor:'pointer', fontSize:14
      }}>+ Добавить объект</button>
    </div>
  );
}

// Корневой компонент с проверкой авторизации
function Root() {
  const { loggedIn } = useAuth();
  return loggedIn ? <Main /> : <LoginPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <Root />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}