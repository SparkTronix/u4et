import { useState } from 'react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';

const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь',
                'Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

export function AddReadingModal({ meter, onClose }) {
  const { readings, setReading } = useApp();
  const t = useTheme();

  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear]   = useState(now.getFullYear());
  const [value, setValue] = useState('');
  const [date, setDate]   = useState(now.toISOString().slice(0, 10));

  const years = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i);

  // Текущее сохранённое показание за выбранный месяц
  const current = readings.find(
    r => r.meterId === meter.id && r.year === year && r.month === month
  );

  // Предыдущее показание (ищем последнее перед выбранным месяцем)
  const prev = readings
    .filter(r => r.meterId === meter.id &&
      (r.year < year || (r.year === year && r.month < month)))
    .sort((a, b) => b.year !== a.year ? b.year - a.year : b.month - a.month)[0];

  const currentVal = current?.value ?? null;
  const prevVal    = prev?.value ?? null;
  const inputVal   = value !== '' ? parseFloat(value) : currentVal;
  const diff       = inputVal !== null && prevVal !== null
    ? (inputVal - prevVal).toFixed(2) : null;

  const inpStyle = {
    padding:'8px 12px', border:`1px solid ${t.border}`,
    borderRadius:8, fontSize:14, background: t.input,
    color: t.text, width:'100%', boxSizing:'border-box'
  };
  const selStyle = { ...inpStyle, cursor:'pointer' };

  const save = () => {
    if (value === '') return;
    setReading(meter.id, year, month, parseFloat(value), date);
    onClose();
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>

      {/* Выбор года и месяца */}
      <div style={{ display:'flex', gap:8 }}>
        <select value={year} onChange={e => setYear(Number(e.target.value))} style={selStyle}>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
        <select value={month} onChange={e => setMonth(Number(e.target.value))} style={selStyle}>
          {MONTHS.map((m, i) => <option key={i} value={i+1}>{m}</option>)}
        </select>
      </div>

      {/* Дата записи */}
      <div>
        <label style={{ fontSize:12, color: t.subtext }}>Дата записи</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} style={inpStyle} />
      </div>

      {/* Текущие показания */}
      <div>
        <label style={{ fontSize:12, color: t.subtext }}>Текущие показания</label>
        <input
          type="number"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={currentVal !== null ? `Сохранено: ${currentVal}` : 'Введите показание'}
          style={inpStyle}
        />
      </div>

      {/* Инфо блок */}
      <div style={{
        background: t.block, borderRadius:10, padding:12,
        display:'flex', flexDirection:'column', gap:6, fontSize:13
      }}>
        <Row label="Предыдущие показания"
          value={prevVal !== null ? `${prevVal}` : '—'}
          sub={prev ? `${MONTHS[prev.month-1]} ${prev.year}${prev.date ? ' · ' + prev.date : ''}` : null}
          t={t}
        />
        <Row label="Текущие показания"
          value={inputVal !== null ? `${inputVal}` : '—'}
          t={t}
        />
        <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:6, marginTop:2 }}>
          <Row label="Расход"
            value={diff !== null ? `${diff}` : '—'}
            highlight={diff !== null}
            t={t}
          />
        </div>
      </div>

      <button onClick={save} style={{
        padding:'10px', background: t.btnPri, color:'#fff',
        border:'none', borderRadius:8, cursor:'pointer', fontSize:14
      }}>💾 Сохранить</button>
    </div>
  );
}

function Row({ label, value, sub, highlight, t }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <div>
        <span style={{ color: t.subtext }}>{label}</span>
        {sub && <div style={{ fontSize:11, color: t.subtext }}>{sub}</div>}
      </div>
      <b style={{ color: highlight ? '#4f8ef7' : t.text, fontSize: highlight ? 16 : 14 }}>
        {value}
      </b>
    </div>
  );
}