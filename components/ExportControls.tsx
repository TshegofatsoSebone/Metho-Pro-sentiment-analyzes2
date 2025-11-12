import React from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { SentimentResult } from '../types';
import { FileDown } from 'lucide-react';
import { useThemeManager } from '../hooks/useThemeManager';

// Helper function to convert HSL string to RGB array
const hslToRgb = (hslStr: string): [number, number, number] => {
  const [h, s, l] = hslStr.match(/\d+/g)!.map(Number);
  const saturation = s / 100;
  const lightness = l / 100;
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lightness - c / 2;
  let r = 0, g = 0, b = 0;
  if (0 <= h && h < 60) { [r, g, b] = [c, x, 0]; }
  else if (60 <= h && h < 120) { [r, g, b] = [x, c, 0]; }
  else if (120 <= h && h < 180) { [r, g, b] = [0, c, x]; }
  else if (180 <= h && h < 240) { [r, g, b] = [0, x, c]; }
  else if (240 <= h && h < 300) { [r, g, b] = [x, 0, c]; }
  else if (300 <= h && h < 360) { [r, g, b] = [c, 0, x]; }
  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);
  return [r, g, b];
}

const getCssVariable = (name: string) => {
    if(typeof window === 'undefined') return '';
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

interface ExportControlsProps {
  results: SentimentResult[];
}

const ExportControls: React.FC<ExportControlsProps> = ({ results }) => {

  if (results.length === 0) return null;

  const downloadFile = (url: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const header = ['text', 'sentiment', 'confidence', 'keywords', 'explanation'];
    const rows = results.map(r => [
      `"${r.text.replace(/"/g, '""')}"`,
      r.sentiment,
      r.confidence.toFixed(4),
      `"${r.keywords.join(', ')}"`,
      `"${r.explanation.replace(/"/g, '""')}"`
    ]);
    const csvContent = [header.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    downloadFile(url, 'sentiment_analysis_results.csv');
  };

  const handleExportJSON = () => {
    const jsonContent = JSON.stringify(results, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    downloadFile(url, 'sentiment_analysis_results.json');
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const primaryColorHsl = getCssVariable('--color-primary');
    const headerColor = hslToRgb(primaryColorHsl);
    
    doc.setFontSize(18);
    doc.text('Sentiment Analysis Report', 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);

    autoTable(doc, {
      startY: 30,
      head: [['Text', 'Sentiment', 'Confidence', 'Keywords', 'Explanation']],
      body: results.map(r => [r.text, r.sentiment, r.confidence.toFixed(4), r.keywords.join(', '), r.explanation]),
      theme: 'striped',
      headStyles: { fillColor: headerColor },
      didParseCell: function (data) {
          const textColumns = [0, 4]; // text and explanation
          if (textColumns.includes(data.column.index) && data.cell.section === 'body') {
              const text = Array.isArray(data.cell.text) ? data.cell.text[0] : String(data.cell.text);
              const maxLength = data.column.index === 0 ? 40 : 50;
              if (text.length > maxLength) {
                   data.cell.text = text.substring(0, maxLength) + '...';
              }
          }
      }
    });

    doc.save('sentiment_analysis_results.pdf');
  };

  return (
    <div className="flex items-center justify-start space-x-4">
        <h3 className="text-lg font-semibold text-text-base">Export:</h3>
        <button 
            onClick={handleExportCSV} 
            className="flex items-center bg-positive hover:opacity-90 text-white font-semibold py-2 px-3 rounded-lg transition-all duration-300 text-sm shadow-lg transform hover:-translate-y-0.5">
            <FileDown size={16} className="mr-2" />
            CSV
        </button>
        <button 
            onClick={handleExportJSON} 
            className="flex items-center bg-primary hover:opacity-90 text-text-inverted font-semibold py-2 px-3 rounded-lg transition-all duration-300 text-sm shadow-lg transform hover:-translate-y-0.5">
            <FileDown size={16} className="mr-2" />
            JSON
        </button>
        <button 
            onClick={handleExportPDF} 
            className="flex items-center bg-negative hover:opacity-90 text-white font-semibold py-2 px-3 rounded-lg transition-all duration-300 text-sm shadow-lg transform hover:-translate-y-0.5">
            <FileDown size={16} className="mr-2" />
            PDF
        </button>
    </div>
  );
};

export default ExportControls;