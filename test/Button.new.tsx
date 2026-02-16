import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

const Button = ({ label, onClick, disabled, variant = 'primary' }: ButtonProps) => {
  return (
    <button
      className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-lg"
      onClick={onClick}
      disabled={disabled}
      data-variant={variant}
    >
      <span className="mr-3">Action:</span>
      <span className="underline">{label}</span>
      <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24">
        <path d="M5 12h14" />
      </svg>
    </button>
  );
};

export default Button;
