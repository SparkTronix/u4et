import { useState } from 'react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';
import { Modal } from './Modal';
import { ObjectForm } from './ObjectForm';
import { MeterForm } from './MeterForm';
import { MeterCard } from './MeterCard';

export function ObjectBlock({ obj, year }) {
  const { meters, deleteObject } = useApp();
  const t = useTheme();
  const [editOpen, setEditOpen] = useState(false);
  const [addMeter, setAddMeter] = useState(false);
  const objMeters = meters.filter(m => m.objectId === obj.id);

  const Btn = ({ children, onClick, danger }) => (
    <button onClick={onClick} style={{
      border:'none', borderRadius:6, padding:'6px 12px', cursor:'pointer', fontSize:13,
      background: danger ? t.btnDang : t.btnSec,
      color:      danger ? t.btnDangC : t.btnSecC
    }}>{children}</button>
  );

  return (
    <div style={{ background: t.block, borderRadius:12, padding:16, marginBottom:20, boxShadow:'0 2px 8px rgba(0,0,0,.15)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h3 style={{ margin:0, color: t.text }}>🏠 {obj.name}</h3>
        <div style={{ display:'flex', gap:6 }}>
          <Btn onClick={() => setAddMeter(true)}>+ Прибор</Btn>
          <Btn onClick={() => setEditOpen(true)}>✏️</Btn>
          <Btn onClick={() => deleteObject(obj.id)} danger>🗑</Btn>
        </div>
      </div>

      {objMeters.length === 0
        ? <p style={{ color: t.subtext, fontSize:13 }}>Нет приборов</p>
        : objMeters.map(m => <MeterCard key={m.id} meter={m} year={year} />)
      }

      {editOpen && (
        <Modal title="Редактировать объект" onClose={() => setEditOpen(false)}>
          <ObjectForm obj={obj} onClose={() => setEditOpen(false)} />
        </Modal>
      )}
      {addMeter && (
        <Modal title="Добавить прибор" onClose={() => setAddMeter(false)}>
          <MeterForm objectId={obj.id} onClose={() => setAddMeter(false)} />
        </Modal>
      )}
    </div>
  );
}