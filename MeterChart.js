import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

const MONTHS = ['Янв','Фев','Мар','Апр','Май','Июн',
                'Июл','Авг','Сен','Окт','Ноя','Дек'];

export function MeterChart({ meter, year }) {
  const { readings } = useApp();
  const t = useTheme();

  const data = MONTHS.map((mon, i) => {
    const month = i + 1;
    const curr = readings.find(
      r => r.meterId === meter.id && r.year === year && r.month === month
    );
    const prev = readings
      .filter(r => r.meterId === meter.id &&
        (r.year < year || (r.year === year && r.month < month)))
      .sort((a, b) => b.year !== a.year ? b.year - a.year : b.month - a.month)[0];

    const value   = curr?.value ?? null;
    const consume = value !== null && prev?.value != null
      ? parseFloat((value - prev.value).toFixed(2)) : null;

    return { month: mon, показание: value, расход: consume };
  });

  const hasData = data.some(d => d.показание !== null || d.расход !== null);

  if (!hasData) {
    return (
      <div style={{ textAlign:'center', padding:'30px 0', color: t.subtext, fontSize:13 }}>
        Нет данных за {year} год
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{
        background: t.card, border:`1px solid ${t.border}`,
        borderRadius:10, padding:'10px 14px', fontSize:13, color: t.text,
        boxShadow:'0 4px 16px rgba(0,0,0,.2)'
      }}>
        <b style={{ color: t.text }}>{label}</b>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, marginTop:4 }}>
            {p.name}: <b>{p.value ?? '—'}</b>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ width:'100%', height:260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top:10, right:10, left:0, bottom:0 }}>
          <defs>
            <linearGradient id={`grad1_${meter.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#4f8ef7" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id={`grad2_${meter.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f74f4f" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#f74f4f" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke={t.dark ? '#2a2a4a' : '#e0e0e0'}
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: t.subtext, fontSize:12 }}
            axisLine={{ stroke: t.border }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: t.subtext, fontSize:11 }}
            axisLine={false}
            tickLine={false}
            width={50}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize:13, color: t.text, paddingTop:8 }}
          />

          <Area
            type="monotone"
            dataKey="показание"
            stroke="#4f8ef7"
            strokeWidth={2.5}
            fill={`url(#grad1_${meter.id})`}
            dot={{ fill:'#4f8ef7', r:4, strokeWidth:0 }}
            activeDot={{ r:6, strokeWidth:0 }}
            connectNulls
          />
          <Area
            type="monotone"
            dataKey="расход"
            stroke="#f74f4f"
            strokeWidth={2.5}
            fill={`url(#grad2_${meter.id})`}
            dot={{ fill:'#f74f4f', r:4, strokeWidth:0 }}
            activeDot={{ r:6, strokeWidth:0 }}
            connectNulls
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}