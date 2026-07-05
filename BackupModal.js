import { useRef, useState } from 'react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';
import { exportData, importData } from './store';

export function BackupModal({ onClose }) {
  const { data, loadImported } = useApp();
  const t = useTheme();
  const fileRef = useRef();
  const [status, setStatus]   = useState(null); // { type: 'ok'|'err', text }
  const [confirm, setConfirm] = useState(false);
  const [pending, setPending] = useState(null);

  const handleExport = () => {
    exportData(data);
    setStatus({ type: 'ok', text: '✅ Файл успешно скачан!' });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsed = await importData(file);
      setPending(parsed);
      setConfirm(true);
      setStatus(null);
    } catch (err) {
      setStatus({ type: 'err', text: `❌ ${err.message}` });
    }
    e.target.value = '';
  };

  const handleConfirm = () => {
    loadImported(pending);
    setConfirm(false);
    setPending(null);
    setStatus({ type: 'ok', text: '✅ Данные успешно загружены!' });
  };

  const s = {
    section: {
      background: t.block, borderRadius:12,
      padding:16, display:'flex',
      flexDirection:'column', gap:10
    },
    title: { fontSize:14, fontWeight:700, color: t.text, marginBottom:2 },
    sub:   { fontSize:12, color: t.subtext, lineHeight:1.5 },
    btn:   (color) => ({
      padding:'10px 16px', border:'none', borderRadius:8,
      cursor:'pointer', fontSize:14, fontWeight:600,
      background: color, color:'#fff',
      display:'flex', alignItems:'center', gap:8,
      justifyContent:'center'
    }),
    status: (type) => ({
      padding:'10px 14px', borderRadius:8, fontSize:13,
      background: type === 'ok' ? '#1a3a1a' : '#3a1a1a',
      color:      type === 'ok' ? '#4caf50' : '#f74f4f',
      border:`1px solid ${type === 'ok' ? '#4caf50' : '#f74f4f'}`
    })
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>

      {/* Статистика */}
      <div style={{
        ...s.section,
        flexDirection:'row', justifyContent:'space-around', textAlign:'center'
      }}>
        {[
          ['🏠', 'Объектов',  data?.objects?.length  ?? 0],
          ['📟', 'Приборов',  data?.meters?.length   ?? 0],
          ['📋', 'Показаний', data?.readings?.length ?? 0],
        ].map(([icon, label, count]) => (
          <div key={label}>
            <div style={{ fontSize:22 }}>{icon}</div>
            <div style={{ fontSize:20, fontWeight:700, color: t.text }}>{count}</div>
            <div style={{ fontSize:11, color: t.subtext }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Экспорт */}
      <div style={s.section}>
        <div style={s.title}>📤 Экспорт данных</div>
        <div style={s.sub}>
          Скачайте резервную копию всех данных в файл JSON.
          Храните его в надёжном месте.
        </div>
        <button style={s.btn('#4f8ef7')} onClick={handleExport}>
          ⬇️ Скачать резервную копию
        </button>
      </div>

      {/* Импорт */}
      <div style={s.section}>
        <div style={s.title}>📥 Импорт данных</div>
        <div style={s.sub}>
          Загрузите ранее сохранённый файл backup JSON.
          <br />
          <span style={{ color:'#f7a04f', fontWeight:600 }}>
            ⚠️ Текущие данные будут заменены!
          </span>
        </div>
        <button style={s.btn('#4caf50')} onClick={() => fileRef.current.click()}>
          ⬆️ Загрузить резервную копию
        </button>
        <input
          ref={fileRef} type="file" accept=".json"
          style={{ display:'none' }} onChange={handleFileChange}
        />
      </div>

      {/* Подтверждение замены */}
      {confirm && pending && (
        <div style={{
          ...s.section,
          border:`1px solid #f7a04f`,
          background: t.dark ? '#2a1f0a' : '#fff8f0'
        }}>
          <div style={{ ...s.title, color:'#f7a04f' }}>⚠️ Подтвердите импорт</div>
          <div style={{ fontSize:13, color: t.subtext }}>
            В файле найдено:
            <b style={{ color: t.text }}> {pending.objects.length} объектов</b>,
            <b style={{ color: t.text }}> {pending.meters.length} приборов</b>,
            <b style={{ color: t.text }}> {pending.readings.length} показаний</b>.
            <br />Текущие данные будут полностью заменены.
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <button style={{ ...s.btn('#f74f4f'), flex:1 }} onClick={handleConfirm}>
              ✅ Да, заменить
            </button>
            <button style={{ ...s.btn(t.btnSec), flex:1, color: t.btnSecC }}
              onClick={() => { setConfirm(false); setPending(null); }}>
              ✖️ Отмена
            </button>
          </div>
        </div>
      )}

      {/* Статус */}
      {status && (
        <div style={s.status(status.type)}>{status.text}</div>
      )}
    </div>
  );
}