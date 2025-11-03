
import React, { useState, FormEvent } from 'react';

interface InputBarProps {
  onSubmit: (value: string) => void;
  placeholder: string;
  buttonText: string;
  disabled: boolean;
}

const InputBar: React.FC<InputBarProps> = ({ onSubmit, placeholder, buttonText, disabled }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !disabled) {
      onSubmit(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-2 bg-black/50 backdrop-blur-sm rounded-lg border border-cyan-500/30 sticky bottom-0 z-10">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-grow bg-gray-800 text-white placeholder-gray-500 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={disabled}
        className="bg-cyan-600 text-white font-bold py-2 px-6 rounded-md hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
      >
        {buttonText}
      </button>
    </form>
  );
};

export default InputBar;
