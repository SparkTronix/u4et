import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';

const MONTHS = ['Янв','Фев','Мар','Апр','Май','Июн',
                 'Июл','Авг','Сен','Окт','Ноя','Дек'];

export function ReadingsTable({ meterId, year }) {
  const { readings, setReading } = useApp();
  const t = useTheme();

  const getValue = (m) =>
    readings.find(r => r.meterId === meterId && r.year === year && r.month === m)?.value ?? '';

  return (
    <div style={{ overflowX:'auto' }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <tbody>
          <tr>
            {MONTHS.map((mon, i) => (
              <td key={i} style={{ padding:'6px 4px', textAlign:'center' }}>
                <div style={{ color: t.subtext, marginBottom:4 }}>{mon}</div>
                <input
                  type="number"
                  defaultValue={getValue(i + 1)}
                  onBlur={e => {
                    const v = e.target.value;
                    if (v !== '') setReading(meterId, year, i + 1, parseFloat(v));
                  }}
                  style={{
                    width:60, padding:'4px 6px', border:`1px solid ${t.border}`,
                    borderRadius:6, background: t.input, color: t.text
                  }}
                />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}