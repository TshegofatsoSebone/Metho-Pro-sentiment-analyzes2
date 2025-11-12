import React from 'react';
import { BrainCircuit, Info, AlertTriangle } from 'lucide-react';

const InfoCard: React.FC<{ icon: React.ElementType; title: string; children: React.ReactNode }> = ({ icon: Icon, title, children }) => (
  <div className="bg-bg-200 p-6 rounded-lg border border-bg-300">
    <div className="flex items-center mb-3">
      <Icon className="text-accent mr-3" size={24} />
      <h3 className="text-xl font-semibold text-text-base">{title}</h3>
    </div>
    <p className="text-text-muted leading-relaxed">
      {children}
    </p>
  </div>
);

const ModelInfo: React.FC = () => {
  return (
    <div className="bg-bg-base/80 backdrop-blur-sm border border-bg-300 p-6 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-accent">Model Information</h2>
      <div className="space-y-6">
        <InfoCard icon={BrainCircuit} title="Powered by Gemini">
          This dashboard utilizes Google's Gemini family of models to perform sentiment analysis. The model is prompted to evaluate text and return a sentiment classification (Positive, Negative, or Neutral), a confidence score, and relevant keywords. It is specifically tuned for understanding nuanced language.
        </InfoCard>
        <InfoCard icon={Info} title="How It Works">
          When you submit text, the application sends a structured prompt to the Gemini API. The prompt instructs the model to act as a sentiment analysis expert and return its findings in a specific JSON format. This allows for consistent and reliable parsing of the results displayed in the dashboard.
        </InfoCard>
        <InfoCard icon={AlertTriangle} title="Limitations">
          Like all language models, Gemini is not infallible. It may struggle with complex sarcasm, irony, or culturally specific slang. The confidence score is the model's own estimation of its accuracy and should be considered an indicator, not a guarantee. Always critically evaluate results for important applications.
        </InfoCard>
      </div>
    </div>
  );
};

export default ModelInfo;