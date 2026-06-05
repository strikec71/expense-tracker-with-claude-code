import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer, CartesianGrid } from 'recharts';

const COLORS = ['#00d4e8', '#e8365d', '#00c76e', '#e8a020', '#9c6fe4', '#e86840', '#30b8d8'];

const TICK_STYLE = {
  fill: 'rgba(0, 229, 255, 0.42)',
  fontFamily: "'Share Tech Mono', monospace",
  fontSize: 11,
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#0c0c11',
      border: '1px solid rgba(0,229,255,0.35)',
      padding: '10px 14px',
      fontFamily: "'Share Tech Mono', monospace",
    }}>
      <div style={{ color: 'rgba(0,229,255,0.5)', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ color: '#00e5ff', fontSize: 16 }}>
        ${payload[0].value.toFixed(2)}
      </div>
    </div>
  );
}

export default function SpendingChart({ transactions }) {
  const data = Object.entries(
    transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {})
  ).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return (
      <div className="spending-chart">
        <h2>Spending by Category</h2>
        <p className="chart-empty">No expenses to display.</p>
      </div>
    );
  }

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid vertical={false} stroke="rgba(0,229,255,0.06)" />
          <XAxis dataKey="name" tick={TICK_STYLE} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => `$${v}`} tick={TICK_STYLE} axisLine={false} tickLine={false} width={58} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,229,255,0.05)' }} />
          <Bar dataKey="value" radius={[2, 2, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
