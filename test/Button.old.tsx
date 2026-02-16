import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const Button = ({ label, onClick, disabled }: ButtonProps) => {
  return (
    <button
      className="bg-blue-500 text-white p-2 rounded font-medium"
      onClick={onClick}
      disabled={disabled}
    >
      <span className="mr-2">Click:</span>
      {label}
    </button>
  );
};

export default Button;
