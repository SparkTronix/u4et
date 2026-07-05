import { useState } from 'react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';

export function ObjectForm({ obj, onClose }) {
  const { addObject, editObject } = useApp();
  const t = useTheme();
  const [name, setName] = useState(obj?.name || '');

  const save = () => {
    if (!name.trim()) return;
    obj ? editObject(obj.id, name) : addObject(name);
    onClose();
  };

  return (
    <div style={{ display:'flex', gap:8 }}>
      <input
        value={name} onChange={e => setName(e.target.value)}
        placeholder="Название объекта"
        style={{ padding:'8px 12px', border:`1px solid ${t.border}`, borderRadius:8,
          fontSize:14, flex:1, background: t.input, color: t.text }}
      />
      <button onClick={save} style={{
        padding:'8px 16px', background: t.btnPri,
        color:'#fff', border:'none', borderRadius:8, cursor:'pointer'
      }}>Сохранить</button>
    </div>
  );
}