import { useState } from 'react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';

export function MeterForm({ meter, objectId, onClose }) {
  const { addMeter, editMeter } = useApp();
  const t = useTheme();
  const [form, setForm] = useState({
    name: meter?.name || '',
    serial: meter?.serial || '',
    checkDate: meter?.checkDate || ''
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inpStyle = {
    padding:'8px 12px', border:`1px solid ${t.border}`,
    borderRadius:8, fontSize:14, background: t.input, color: t.text
  };

  const save = () => {
    if (!form.name.trim()) return;
    meter ? editMeter(meter.id, form) : addMeter({ ...form, objectId });
    onClose();
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
      <input value={form.name} onChange={e => set('name', e.target.value)}
        placeholder="Название прибора" style={inpStyle} />
      <input value={form.serial} onChange={e => set('serial', e.target.value)}
        placeholder="Серийный номер" style={inpStyle} />
      <input type="date" value={form.checkDate}
        onChange={e => set('checkDate', e.target.value)} style={inpStyle} />
      <button onClick={save} style={{
        padding:'8px 16px', background: t.btnPri,
        color:'#fff', border:'none', borderRadius:8, cursor:'pointer'
      }}>Сохранить</button>
    </div>
  );
}