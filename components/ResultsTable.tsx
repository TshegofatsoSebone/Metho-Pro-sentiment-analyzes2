import React, { useState } from 'react';
import { SentimentResult } from '../types';
import { Tag, Info } from 'lucide-react';
import Modal from './Modal';

const sentimentStyles: Record<string, string> = {
    'Positive': 'bg-positive-muted text-positive border border-positive/20',
    'Negative': 'bg-negative-muted text-negative border border-negative/20',
    'Neutral': 'bg-neutral-muted text-neutral border border-neutral/20',
};


const ConfidenceBar: React.FC<{ score: number }> = ({ score }) => {
    const width = `${score * 100}%`;
    let color;
    if (score > 0.75) {
        color = 'from-positive to-green-400';
    } else if (score > 0.4) {
        color = 'from-yellow-500 to-amber-400';
    } else {
        color = 'from-negative to-red-400';
    }
    
    return (
        <div className="w-full bg-bg-300 rounded-full h-2.5">
            <div className={`bg-gradient-to-r ${color} h-2.5 rounded-full`} style={{ width }}></div>
        </div>
    )
}

const ResultsTable: React.FC<{ results: SentimentResult[] }> = ({ results }) => {
  const [explanationToShow, setExplanationToShow] = useState<SentimentResult | null>(null);

  return (
    <div className="w-full h-full bg-bg-base/50 rounded-lg p-4 flex flex-col">
        <h3 className="text-lg font-semibold mb-2 text-text-base">Detailed Results</h3>
        <div className="flex-grow overflow-y-auto">
        <table className="w-full text-sm text-left text-text-muted">
            <thead className="text-xs text-text-muted uppercase bg-bg-200 sticky top-0">
            <tr>
                <th scope="col" className="px-4 py-3 w-[35%]">Text</th>
                <th scope="col" className="px-4 py-3 w-[15%]">Sentiment</th>
                <th scope="col" className="px-4 py-3 w-[20%]">Confidence</th>
                <th scope="col" className="px-4 py-3 w-[20%]">Keywords</th>
                <th scope="col" className="px-4 py-3 w-[10%] text-center">Explanation</th>
            </tr>
            </thead>
            <tbody>
            {results.map((result, index) => (
                <tr key={index} className="border-b border-bg-300 hover:bg-bg-200">
                <td className="px-4 py-4 font-medium text-text-base max-w-xs truncate" title={result.text}>{result.text}</td>
                <td className="px-4 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${sentimentStyles[result.sentiment]}`}>
                    {result.sentiment}
                    </span>
                </td>
                <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                        <ConfidenceBar score={result.confidence} />
                        <span className="font-mono text-xs text-text-muted">{(result.confidence * 100).toFixed(0)}%</span>
                    </div>
                </td>
                <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                    {result.keywords.length > 0 ? result.keywords.map((kw, i) => (
                        <span key={i} className="bg-bg-300 text-accent text-xs font-medium px-2 py-0.5 rounded-md flex items-center">
                            <Tag size={12} className="mr-1"/>{kw}
                        </span>
                    )) : <span className="text-text-muted">None</span>}
                    </div>
                </td>
                <td className="px-4 py-4 text-center">
                    <button 
                        onClick={() => setExplanationToShow(result)} 
                        className="p-1 text-accent hover:bg-accent/10 rounded-full transition-colors"
                        title="View explanation"
                    >
                        <Info size={18} />
                    </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>

        {explanationToShow && (
            <Modal
                isOpen={!!explanationToShow}
                onClose={() => setExplanationToShow(null)}
                title="Sentiment Explanation"
            >
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-text-base mb-1">Original Text</h4>
                        <blockquote className="border-l-4 border-bg-300 pl-4 py-2 text-text-muted bg-bg-100 rounded-r-md">
                            {explanationToShow.text}
                        </blockquote>
                    </div>
                    <div>
                        <h4 className="font-semibold text-text-base mb-1">Model's Explanation</h4>
                        <p className="text-text-base">{explanationToShow.explanation}</p>
                    </div>
                </div>
            </Modal>
        )}
    </div>
  );
};

export default ResultsTable;