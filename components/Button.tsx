import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function Button({ 
  href, 
  onClick, 
  children, 
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false
}: ButtonProps) {
  const baseClasses = 'px-8 py-3 rounded-brand font-semibold transition-all duration-300 text-center';
  
  const variantClasses = {
    primary: 'bg-brand-secondary text-white hover:shadow-lg hover:shadow-brand-accent/20',
    secondary: 'bg-transparent border-2 border-brand-secondary text-brand-secondary hover:bg-brand-secondary hover:text-white',
    accent: 'bg-brand-accent text-brand-primary hover:bg-brand-accent/90'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
