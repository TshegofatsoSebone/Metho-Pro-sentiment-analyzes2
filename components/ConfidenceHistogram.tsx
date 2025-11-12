import React, { useMemo, useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { SentimentResult } from '../types';
import { useThemeManager } from '../hooks/useThemeManager';

interface ConfidenceHistogramProps {
  results: SentimentResult[];
}

const getCssVariable = (name: string) => {
    if(typeof window === 'undefined') return '';
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

const ConfidenceHistogram: React.FC<ConfidenceHistogramProps> = ({ results }) => {
  const { theme, colorScheme } = useThemeManager();
  const [barColors, setBarColors] = useState({ primary: '', accent: ''});
  
  useEffect(() => {
    requestAnimationFrame(() => {
        setBarColors({
            primary: `hsl(${getCssVariable('--color-primary')})`,
            accent: `hsl(${getCssVariable('--color-accent')})`,
        });
    });
  }, [theme, colorScheme]);


  const data = useMemo(() => {
    const bins = [
      { name: '0-0.2', count: 0 },
      { name: '0.2-0.4', count: 0 },
      { name: '0.4-0.6', count: 0 },
      { name: '0.6-0.8', count: 0 },
      { name: '0.8-1.0', count: 0 },
    ];

    results.forEach(result => {
      if (result.confidence <= 0.2) bins[0].count++;
      else if (result.confidence <= 0.4) bins[1].count++;
      else if (result.confidence <= 0.6) bins[2].count++;
      else if (result.confidence <= 0.8) bins[3].count++;
      else bins[4].count++;
    });

    return bins;
  }, [results]);
  
  const tooltipStyle = {
      backgroundColor: `hsla(${getCssVariable('--color-bg-base')} / 0.8)`,
      backdropFilter: 'blur(4px)',
      borderColor: `hsl(${getCssVariable('--color-bg-300')})`,
      color: `hsl(${getCssVariable('--color-text-base')})`,
      borderRadius: '0.5rem',
  };
  
  const axisColor = `hsl(${getCssVariable('--color-text-muted')})`;
  const gridColor = `hsl(${getCssVariable('--color-bg-300')})`;

  return (
    <div className="w-full h-64">
        <h3 className="text-lg font-semibold text-center mb-2 text-text-base">Confidence Score Distribution</h3>
        <ResponsiveContainer>
            <BarChart data={data}>
                <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={barColors.accent} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={barColors.primary} stopOpacity={0.8}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} />
                <YAxis stroke={axisColor} allowDecimals={false} tick={{ fill: axisColor, fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ color: `hsl(${getCssVariable('--color-text-muted')})`, fontSize: '14px' }} />
                <Bar dataKey="count" name="Entries" fill="url(#barGradient)" />
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default ConfidenceHistogram;