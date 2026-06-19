import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../api';

const COLORS = ['#c97b30', '#4f8f5c', '#3f8e8c', '#b5483a', '#9b7e4f', '#8a7d6a'];

function CategoryChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get('/transactions/summary/by-category').then((res) => {
      const formatted = res.data.map((row) => ({
        name: row.category,
        value: Number(row.total),
      }));
      setData(formatted);
    });
  }, []);

  if (data.length === 0) return <p className="empty">No spending data yet.</p>;

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} innerRadius={50} paddingAngle={2}>
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#ffffff', border: '1px solid #ece5d8', borderRadius: 8, color: '#3a3228' }}
            formatter={(value) => `$${Number(value).toFixed(2)}`}
          />
          <Legend wrapperStyle={{ color: '#8a7d6a', fontSize: 13 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CategoryChart;