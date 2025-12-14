import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center font-medium rounded-full transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyle = {
    primary: 'bg-candy-600 text-white hover:bg-candy-700',
    secondary: 'bg-purple-600 text-white hover:bg-purple-700',
    danger: 'bg-red-500 text-white hover:bg-red-600',
    outline: 'border border-candy-600 text-candy-600 hover:bg-candy-50',
    ghost: 'text-gray-600 hover:bg-gray-100',
  };

  const sizeStyle = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`${base} ${variantStyle[variant]} ${sizeStyle[size]} ${className}`}
    >
      {isLoading && (
        <svg
          className="animate-spin h-4 w-4 mr-2"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            className="opacity-25"
          />
          <path
            fill="currentColor"
            className="opacity-75"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
