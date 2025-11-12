import React from 'react';

interface TextAreaInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const TextAreaInput: React.FC<TextAreaInputProps> = ({ value, onChange, placeholder }) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Enter text to analyze, one entry per line..."}
      className="flex-grow w-full bg-bg-200 text-text-base border-2 border-bg-300 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 resize-none"
    />
  );
};

export default TextAreaInput;