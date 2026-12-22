import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { LuChartPie } from 'react-icons/lu';
import { getCategoryExpenseTotals } from '../services/expensesApi';

const COLORS = ['#16A36A', '#2563EB', '#F59E0B', '#8B5CF6', '#EF4444', '#0EA5E9'];

const CategoryWiseExpensesChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    getCategoryExpenseTotals()
      .then((response) => {
        if (!active) return;
        const formattedData = response.data.map((item) => ({
          name: item._id,
          value: item.totalAmount,
        }));
        setData(formattedData);
      })
      .catch((fetchError) => {
        console.error('Error fetching category-wise expenses:', fetchError);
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
          <h2>Category Wise Expenses</h2>
          <p>See where your money goes</p>
        </div>
        <span className="expenses-chart-icon" aria-hidden="true"><LuChartPie /></span>
      </div>
      <div className="expenses-category-content">
        {loading ? (
          <div className="expenses-chart-state" role="status">Loading expense categories…</div>
        ) : error ? (
          <div className="expenses-chart-state" role="status">Expense categories could not be loaded. Please try again later.</div>
        ) : data.length === 0 ? (
          <div className="expenses-chart-state">
            <span className="expenses-chart-empty-icon" aria-hidden="true"><LuChartPie /></span>
            Add expenses to see your category breakdown.
          </div>
        ) : (
          <>
            <div className="expenses-category-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="57%"
                    outerRadius="83%"
                    paddingAngle={3}
                    stroke="none"
                  >
                    {data.map((item, index) => (
                      <Cell key={`${item.name}-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [value, name]}
                    contentStyle={{ border: '1px solid #E2E8F0', borderRadius: 10, boxShadow: '0 8px 20px rgba(16,29,53,.08)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="expenses-category-legend">
              {data.map((item, index) => (
                <div className="expenses-category-legend-item" key={`${item.name}-legend-${index}`}>
                  <span><i style={{ backgroundColor: COLORS[index % COLORS.length] }} />{item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </article>
  );
};

export default CategoryWiseExpensesChart;
