import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { LuChartNoAxesColumnIncreasing } from 'react-icons/lu';
import { getMonthlyExpenseTotals } from '../services/expensesApi';

const MonthlyExpensesChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    getMonthlyExpenseTotals()
      .then((response) => {
        if (!active) return;
        const formattedData = response.data.map((item) => ({
          month: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
          totalAmount: item.totalAmount,
        }));
        setData(formattedData);
      })
      .catch((fetchError) => {
        console.error('Error fetching expenses data:', fetchError);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <article className="expenses-chart-card">
      <div className="expenses-chart-heading">
        <div>
          <h2>Monthly Expenses</h2>
          <p>Your spending over time</p>
        </div>
        <span className="expenses-chart-icon" aria-hidden="true"><LuChartNoAxesColumnIncreasing /></span>
      </div>
      <div className="expenses-chart-area">
        {loading ? (
          <div className="expenses-chart-state" role="status">Loading monthly expenses…</div>
        ) : error ? (
          <div className="expenses-chart-state" role="status">Monthly expenses could not be loaded. Please try again later.</div>
        ) : data.length === 0 ? (
          <div className="expenses-chart-state">
            <span className="expenses-chart-empty-icon" aria-hidden="true"><LuChartNoAxesColumnIncreasing /></span>
            Add expenses to see your monthly spending.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 12, right: 10, left: -14, bottom: 8 }}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" strokeDasharray="4 4" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11 }}
                tickFormatter={(value) => value >= 1000 ? `${Math.round(value / 1000)}k` : value}
              />
              <Tooltip
                formatter={(value) => [value, 'Expenses']}
                contentStyle={{ border: '1px solid #E2E8F0', borderRadius: 10, boxShadow: '0 8px 20px rgba(16,29,53,.08)' }}
                cursor={{ fill: '#F1F5F9' }}
              />
              <Bar dataKey="totalAmount" fill="#16A36A" radius={[5, 5, 0, 0]} maxBarSize={42} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </article>
  );
};

export default MonthlyExpensesChart;
