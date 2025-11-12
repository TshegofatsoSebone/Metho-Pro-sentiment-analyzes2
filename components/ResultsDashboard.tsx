import React from 'react';
import { SentimentResult } from '../types';
import SentimentChart from './SentimentChart';
import ConfidenceHistogram from './ConfidenceHistogram';
import ResultsTable from './ResultsTable';
import ExportControls from './ExportControls';

interface ResultsDashboardProps {
  results: SentimentResult[];
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ results }) => {
  return (
    <div className="w-full h-full flex flex-col space-y-6">
      <ExportControls results={results} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-bg-200 p-4 rounded-lg"><SentimentChart results={results} /></div>
        <div className="bg-bg-200 p-4 rounded-lg"><ConfidenceHistogram results={results} /></div>
      </div>
      <div className="flex-grow overflow-hidden">
        <ResultsTable results={results} />
      </div>
    </div>
  );
};

export default ResultsDashboard;