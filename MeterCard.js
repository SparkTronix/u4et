import { useState } from 'react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';
import { Modal } from './Modal';
import { MeterForm } from './MeterForm';
import { ReadingsTable } from './ReadingsTable';
import { AddReadingModal } from './AddReadingModal';
import { MeterChart } from './MeterChart';

export function MeterCard({ meter, year }) {
  const { deleteMeter, readings } = useApp();
  const t = useTheme();
  const [editOpen,    setEditOpen]    = useState(false);
  const [readOpen,    setReadOpen]    = useState(false);
  const [addReadOpen, setAddReadOpen] = useState(false);
  const [chartOpen,   setChartOpen]   = useState(false);

  // Последнее показание
  const lastReading = readings
    .filter(r => r.meterId === meter.id)
    .sort((a, b) => b.year !== a.year ? b.year - a.year : b.month - a.month)[0];

  // Предпоследнее (для расхода)
  const prevReading = readings
    .filter(r => r.meterId === meter.id &&
      (r.year < (lastReading?.year ?? 0) ||
       (r.year === lastReading?.year && r.month < (lastReading?.month ?? 0))))
    .sort((a, b) => b.year !== a.year ? b.year - a.year : b.month - a.month)[0];

  const lastVal = lastReading?.value ?? null;
  const prevVal = prevReading?.value ?? null;
  const diff    = lastVal !== null && prevVal !== null
    ? (lastVal - prevVal).toFixed(2) : null;

  const Btn = ({ children, onClick, danger, title, active }) => (
    <button onClick={onClick} title={title} style={{
      border: active ? `2px solid ${t.btnPri}` : 'none',
      borderRadius:6, padding:'4px 10px',
      cursor:'pointer', fontSize:16,
      background: danger ? t.btnDang : active ? t.btnSec : t.btnSec,
      color:      danger ? t.btnDangC : t.btnSecC
    }}>{children}</button>
  );

  return (
    <div style={{
      background: t.card, borderRadius:10, padding:16,
      marginBottom:10, boxShadow:'0 1px 4px rgba(0,0,0,.15)'
    }}>
      {/* Шапка */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <b style={{ color: t.text }}>{meter.name}</b>
          <div style={{ fontSize:12, color: t.subtext }}>
            № {meter.serial} | Поверка: {meter.checkDate || '—'}
          </div>
          {lastVal !== null && (
            <div style={{ fontSize:12, marginTop:4, display:'flex', gap:10 }}>
              <span style={{ color: t.subtext }}>
                Последнее: <b style={{ color: t.text }}>{lastVal}</b>
              </span>
              {diff !== null && (
                <span style={{ color: parseFloat(diff) > 0 ? '#f74f4f' : '#4caf50' }}>
                  Расход: <b>{diff}</b>
                </span>
              )}
            </div>
          )}
        </div>
        <div style={{ display:'flex', gap:6 }}>
          <Btn onClick={() => setAddReadOpen(true)} title="Добавить показание">➕</Btn>
          <Btn onClick={() => setChartOpen(v => !v)} title="График" active={chartOpen}>📈</Btn>
          <Btn onClick={() => setReadOpen(true)}    title="Таблица показаний">📊</Btn>
          <Btn onClick={() => setEditOpen(true)}    title="Редактировать">✏️</Btn>
          <Btn onClick={() => deleteMeter(meter.id)} danger title="Удалить">🗑</Btn>
        </div>
      </div>

      {/* График раскрывается прямо в карточке */}
      {chartOpen && (
        <div style={{
          marginTop:16, padding:12,
          background: t.block, borderRadius:10,
          border:`1px solid ${t.border}`
        }}>
          <div style={{ fontSize:13, color: t.subtext, marginBottom:8 }}>
            График показаний и расхода за <b style={{ color: t.text }}>{year}</b> год
          </div>
          <MeterChart meter={meter} year={year} />
        </div>
      )}

      {/* Модалки */}
      {addReadOpen && (
        <Modal title={`Показание — ${meter.name}`} onClose={() => setAddReadOpen(false)}>
          <AddReadingModal meter={meter} onClose={() => setAddReadOpen(false)} />
        </Modal>
      )}
      {editOpen && (
        <Modal title="Редактировать прибор" onClose={() => setEditOpen(false)}>
          <MeterForm meter={meter} onClose={() => setEditOpen(false)} />
        </Modal>
      )}
      {readOpen && (
        <Modal title={`Таблица — ${meter.name} (${year})`} onClose={() => setReadOpen(false)}>
          <ReadingsTable meterId={meter.id} year={year} />
        </Modal>
      )}
    </div>
  );
}