import React, { useMemo, useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { SentimentResult, Sentiment } from '../types';
import { useThemeManager } from '../hooks/useThemeManager';

interface SentimentChartProps {
  results: SentimentResult[];
}

const getCssVariable = (name: string) => {
    if(typeof window === 'undefined') return '';
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

const SentimentChart: React.FC<SentimentChartProps> = ({ results }) => {
  const { theme, colorScheme } = useThemeManager();
  const [chartColors, setChartColors] = useState({
    [Sentiment.Positive]: '',
    [Sentiment.Negative]: '',
    [Sentiment.Neutral]: '',
  });

  useEffect(() => {
    // We need to wait for the DOM to update with the new CSS variables
    // A microtask (Promise.resolve) or a small timeout would also work
    requestAnimationFrame(() => {
        setChartColors({
            [Sentiment.Positive]: `hsl(${getCssVariable('--color-positive')})`,
            [Sentiment.Negative]: `hsl(${getCssVariable('--color-negative')})`,
            [Sentiment.Neutral]: `hsl(${getCssVariable('--color-neutral')})`,
        });
    });
  }, [theme, colorScheme]);
  
  const data = useMemo(() => {
    const counts = results.reduce((acc, result) => {
      acc[result.sentiment] = (acc[result.sentiment] || 0) + 1;
      return acc;
    }, {} as Record<Sentiment, number>);

    return Object.entries(counts).map(([name, value]) => ({
      name: name as Sentiment,
      value,
    }));
  }, [results]);

  if (!data || data.length === 0) {
    return <div className="text-center text-text-muted">No data for chart.</div>;
  }
  
  const tooltipStyle = {
      backgroundColor: `hsla(${getCssVariable('--color-bg-base')} / 0.8)`,
      backdropFilter: 'blur(4px)',
      borderColor: `hsl(${getCssVariable('--color-bg-300')})`,
      color: `hsl(${getCssVariable('--color-text-base')})`,
      borderRadius: '0.5rem',
  };

  return (
    <div className="w-full h-64">
      <h3 className="text-lg font-semibold text-center mb-2 text-text-base">Sentiment Distribution</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={chartColors[entry.name]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ color: `hsl(${getCssVariable('--color-text-muted')})`, fontSize: '14px' }}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentChart;