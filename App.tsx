import React, { useState, useCallback } from 'react';
import { analyzeSentimentBatch, analyzeImageSentiment } from './services/geminiService';
import { SentimentResult, AppView } from './types';
import Header from './components/Header';
import TextAreaInput from './components/TextAreaInput';
import FileUpload from './components/FileUpload';
import Loader from './components/Loader';
import ResultsDashboard from './components/ResultsDashboard';
import VisualizationsView from './components/VisualizationsView';
import ReportsView from './components/ReportsView';
import ModelInfo from './components/ModelInfo';
import { FileText, Type, Image as ImageIcon, AlertTriangle } from 'lucide-react';
import ThemeSettings from './components/ThemeSettings';

const isValidInput = (text: string): { valid: boolean; message: string } => {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) {
        return { valid: false, message: 'Input contains no valid text to analyze.' };
    }

    for (const line of lines) {
        const trimmedLine = line.trim();
        if (trimmedLine.length === 0) continue;

        // Check for extremely short text.
        if (trimmedLine.length < 10) {
            return { valid: false, message: 'Input text is too short. Please provide at least 10 characters of meaningful text per line.' };
        }

        // Check for inputs consisting only of special characters/punctuation.
        if (!/[a-zA-Z0-9]/.test(trimmedLine)) {
            return { valid: false, message: 'Input consists only of punctuation or special characters. Please provide meaningful text.' };
        }

        // Check for excessively repeated single characters (e.g., "aaaaaaaaaa") - 10 or more
        if (/(.)\1{9,}/.test(trimmedLine)) {
            return { valid: false, message: 'Input contains excessively repeated characters. Please provide meaningful text.' };
        }
        // Check for long strings of non-alphanumeric characters (e.g., "..........") - 10 or more
        if (/[^a-zA-Z0-9\s]{9,}/.test(trimmedLine)) {
            return { valid: false, message: 'Input contains long strings of symbols or punctuation. Please provide meaningful text.' };
        }
        // Check for low ratio of alphanumeric characters to filter gibberish
        const alphanumeric = trimmedLine.match(/[a-zA-Z0-9]/g) || [];
        if (trimmedLine.length >= 10 && (alphanumeric.length / trimmedLine.length) < 0.4) {
             return { valid: false, message: 'Input appears to be unreadable or gibberish. Please provide meaningful text.' };
        }
        // Add a check for lines that are just a single word repeated multiple times
        const words = trimmedLine.split(/\s+/);
        if (words.length >= 5 && new Set(words).size === 1) {
            return { valid: false, message: 'Input consists of the same word repeated. Please provide meaningful text.' };
        }
    }
    
    return { valid: true, message: '' };
};


const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [imageData, setImageData] = useState<{ data: string; mimeType: string; } | null>(null);
  const [results, setResults] = useState<SentimentResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<AppView>('analysis');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleTextFileRead = (content: string, name: string) => {
    setInputText(content);
    setFileName(name);
    setImageData(null);
    setError(null);
  };

  const handleImageRead = (image: { data: string; mimeType: string; name: string }) => {
    setImageData({ data: image.data, mimeType: image.mimeType });
    setFileName(image.name);
    // Keep inputText as it can serve as context for the image
    setError(null);
  };

  const handleUnsupportedFile = (name: string, message?: string) => {
    setError(message || `File type for "${name}" is not supported. Please upload text (.txt, .csv) or image files.`);
    setInputText('');
    setFileName(name);
    setImageData(null);
  };

  const handleAnalyze = useCallback(async () => {
    if (!inputText.trim() && !imageData) {
      setError('Please enter some text or upload a file to analyze.');
      return;
    }
    
    // Pre-analysis validation for text input
    if (!imageData) {
        const validation = isValidInput(inputText);
        if (!validation.valid) {
            setError(validation.message);
            return;
        }
    }
    
    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      let analysisResults: SentimentResult[];
      if (imageData) {
        analysisResults = await analyzeImageSentiment(imageData, inputText);
      } else {
        const texts = inputText.split('\n').filter(line => line.trim() !== '');
        analysisResults = await analyzeSentimentBatch(texts);
      }
      setResults(analysisResults);
    } catch (err) {
      console.error('Analysis failed:', err);
      const message = err instanceof Error ? err.message : 'An unknown error occurred during analysis.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, imageData]);

  const clearInput = () => {
    setInputText('');
    setFileName(null);
    setResults([]);
    setError(null);
    setImageData(null);
  }

  const renderContent = () => {
    switch (activeView) {
      case 'analysis':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="bg-bg-base/80 backdrop-blur-sm border border-bg-300 p-6 rounded-2xl shadow-lg flex flex-col">
              <h2 className="text-2xl font-bold mb-4 text-accent">Input Data</h2>
              <div className="flex-grow flex flex-col">
                <TextAreaInput
                  value={inputText}
                  onChange={setInputText}
                  placeholder={imageData ? "Add a caption or context for the image (optional)..." : "Enter text to analyze, one entry per line..."}
                />
                <div className="flex items-center justify-between mt-4">
                  <FileUpload
                    onFileRead={handleTextFileRead}
                    onImageRead={handleImageRead}
                    onUnsupportedFile={handleUnsupportedFile}
                  />
                  {fileName && (
                    <div className="flex items-center text-sm text-text-muted ml-4 truncate flex-1">
                        {imageData ? (
                            <img src={`data:${imageData.mimeType};base64,${imageData.data}`} alt="preview" className="w-10 h-10 object-cover rounded-md mr-2 flex-shrink-0" />
                        ) : (
                            <FileText size={24} className="mr-2 text-accent flex-shrink-0" />
                        )}
                        <span className="truncate" title={fileName}>{fileName}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-6 flex space-x-4">
                <button
                  onClick={handleAnalyze}
                  disabled={isLoading || (!inputText.trim() && !imageData)}
                  className="w-full bg-gradient-to-r from-accent to-primary hover:opacity-90 disabled:from-bg-400 disabled:to-bg-500 disabled:cursor-not-allowed text-text-inverted font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg disabled:shadow-none"
                >
                  {isLoading ? 'Analyzing...' : 'Analyze Sentiment'}
                </button>
                 <button
                  onClick={clearInput}
                  disabled={isLoading}
                  className="w-full bg-bg-200 hover:bg-bg-300 text-text-base font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:bg-bg-400 disabled:cursor-not-allowed"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Results Section */}
            <div className="bg-bg-base/80 backdrop-blur-sm border border-bg-300 p-6 rounded-2xl shadow-lg flex flex-col min-h-[400px] lg:min-h-0">
               <h2 className="text-2xl font-bold mb-4 text-accent">Analysis Results</h2>
              <div className="flex-grow flex items-center justify-center">
                {isLoading && <Loader />}
                {error && !isLoading && (
                    <div className="text-center text-negative bg-negative-muted p-4 rounded-lg flex items-start space-x-3">
                        <AlertTriangle className="w-6 h-6 text-negative flex-shrink-0 mt-1" />
                        <div className="text-left">
                            <p className="font-semibold">Analysis Failed</p>
                            <p>{error}</p>
                        </div>
                    </div>
                )}
                {!isLoading && !error && results.length === 0 && (
                  <div className="text-center text-text-muted">
                    { imageData ? <ImageIcon size={48} className="mx-auto mb-4" /> : <Type size={48} className="mx-auto mb-4" /> }
                    <p>Your analysis results will appear here.</p>
                    <p className="text-sm">Enter text or upload a file and click "Analyze".</p>
                  </div>
                )}
                {!isLoading && !error && results.length > 0 && (
                  <ResultsDashboard results={results} />
                )}
              </div>
            </div>
          </div>
        );
      case 'visualizations':
        return <VisualizationsView results={results} />;
      case 'reports':
        return <ReportsView results={results} />;
      case 'model':
        return <ModelInfo />;
      default:
        return null;
    }
  };


  return (
    <div className="flex min-h-screen font-sans">
      <Header 
        activeView={activeView} 
        onNavigate={setActiveView}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        {renderContent()}
      </main>
      <ThemeSettings isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default App;