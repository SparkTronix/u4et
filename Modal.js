import { useTheme } from './ThemeContext';

export function Modal({ title, onClose, children }) {
  const t = useTheme();
  return (
    <div style={{
      position:'fixed', inset:0, background:'rgba(0,0,0,.6)',
      display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000
    }} onClick={onClose}>
      <div style={{
        background: t.card, borderRadius:12, padding:24,
        minWidth:340, maxWidth:500, width:'90%',
        boxShadow:'0 8px 32px rgba(0,0,0,.3)', color: t.text
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <b style={{ color: t.text }}>{title}</b>
          <button onClick={onClose} style={{
            border:'none', background:'none',
            fontSize:18, cursor:'pointer', color: t.text
          }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}