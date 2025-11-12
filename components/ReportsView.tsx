import React from 'react';
import { SentimentResult } from '../types';
import ResultsTable from './ResultsTable';
import ExportControls from './ExportControls';
import { FileText } from 'lucide-react';

interface ReportsViewProps {
  results: SentimentResult[];
}

const ReportsView: React.FC<ReportsViewProps> = ({ results }) => {
  return (
    <div className="bg-bg-base/80 backdrop-blur-sm border border-bg-300 p-6 rounded-2xl shadow-lg flex flex-col min-h-[60vh]">
      <h2 className="text-3xl font-bold mb-2 text-accent">Export & Reports</h2>
      {results.length > 0 ? (
        <>
        <div className="mb-6">
            <ExportControls results={results} />
        </div>
        <div className="flex-grow overflow-hidden">
            <ResultsTable results={results} />
        </div>
        </>
      ) : (
        <div className="flex-grow flex items-center justify-center text-center text-text-muted">
            <div>
                <FileText size={48} className="mx-auto mb-4" />
                <p>No analysis results to report or export.</p>
                <p className="text-sm">Please go to the 'Input & Analysis' page to generate results first.</p>
            </div>
        </div>
      )}
    </div>
  );
};

export default ReportsView;