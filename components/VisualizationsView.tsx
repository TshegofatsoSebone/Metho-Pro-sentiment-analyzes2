import React from 'react';
import { SentimentResult } from '../types';
import SentimentChart from './SentimentChart';
import ConfidenceHistogram from './ConfidenceHistogram';
import { BarChart2 } from 'lucide-react';

interface VisualizationsViewProps {
  results: SentimentResult[];
}

const VisualizationsView: React.FC<VisualizationsViewProps> = ({ results }) => {
  return (
    <div className="bg-bg-base/80 backdrop-blur-sm border border-bg-300 p-6 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-accent">Visualizations</h2>
      {results.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-bg-200 p-4 rounded-lg"><SentimentChart results={results} /></div>
          <div className="bg-bg-200 p-4 rounded-lg"><ConfidenceHistogram results={results} /></div>
        </div>
      ) : (
        <div className="text-center text-text-muted py-16">
            <BarChart2 size={48} className="mx-auto mb-4" />
            <p>No analysis results to visualize.</p>
            <p className="text-sm">Please go to the 'Input & Analysis' page to generate results first.</p>
        </div>
      )}
    </div>
  );
};

export default VisualizationsView;