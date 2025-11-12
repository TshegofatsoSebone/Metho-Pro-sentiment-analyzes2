import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

interface FileUploadProps {
  onFileRead: (content: string, name: string) => void;
  onImageRead: (image: { data: string, mimeType: string, name: string }) => void;
  onUnsupportedFile: (name: string, message?: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileRead, onImageRead, onUnsupportedFile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const extension = file.name.split('.').pop()?.toLowerCase();
      const supportedText = ['txt', 'csv'];
      const isImage = file.type.startsWith('image/');

      if (isImage) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const base64Data = (e.target?.result as string).split(',')[1];
          if(base64Data) {
            onImageRead({ data: base64Data, mimeType: file.type, name: file.name });
          }
        };
        reader.readAsDataURL(file);

      } else if (extension && supportedText.includes(extension)) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          let processedContent = content;
          if (extension === 'csv') {
            // Extracts the first column from a CSV, trims whitespace, removes quotes, and filters empty lines.
            processedContent = content
              .split(/\r?\n/)
              .map(line => line.split(',')[0].trim().replace(/^"|"$/g, ''))
              .filter(text => text.trim() !== '')
              .join('\n');
          }
          
          if (processedContent.trim() === '') {
            onUnsupportedFile(file.name, `File "${file.name}" is empty or contains no valid text.`);
          } else {
            onFileRead(processedContent, file.name);
          }
        };
        reader.readAsText(file);

      } else {
        // All other file types are considered unsupported and will show a message in the UI.
        onUnsupportedFile(file.name);
      }
    }
    // Reset file input to allow uploading the same file again
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".txt,.csv,.png,.jpg,.jpeg,.webp,.gif,.pdf,.docx"
      />
      <button
        onClick={handleClick}
        className="flex items-center bg-bg-200 hover:bg-bg-300 text-text-base font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
      >
        <Upload size={18} className="mr-2" />
        Upload File
      </button>
    </>
  );
};

export default FileUpload;