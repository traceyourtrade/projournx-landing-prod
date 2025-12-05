"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface GlowingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'blurred' | 'transparent';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  shadowColor?: 'primary' | 'secondary' | 'white' | 'transperent';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const shadowStyles = {
  primary: 'shadow-[0_0_24px_rgba(var(--primary),0.5)]',
  secondary: 'shadow-[0_0_24px_rgba(var(--secondary),0.5)]',
  white: 'shadow-[0_0_24px_rgba(255,255,255,0.5)]',
  transperent: 'shadow-[0_0_0]'
};

const variantStyles = {
  primary: 'bg-primary dark:bg-primary text-white hover:bg-primary/90 dark:hover:bg-primary/90',
  secondary: 'bg-secondary dark:bg-secondary text-white hover:bg-secondary/90 dark:hover:bg-secondary/90',
  blurred: 'blurred-border-rounded bg-white/10 text-white hover:bg-white/20 border-white/20',
  transparent: 'bg-transparent text-white hover:bg-white/10 border border-white/30 hover:border-white/50',
};

const focusStyles = {
  primary: 'focus:ring-primary/50',
  secondary: 'focus:ring-secondary/50',
  white: 'focus:ring-white/50',
  transperent: ''
};

export const GlowingButton: React.FC<GlowingButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'default',
  shadowColor = 'primary',
  icon,
  iconPosition = 'left',
  ...props
}) => {
  return (
    <>
      <button
        className={cn(
          'relative inline-flex items-center justify-center rounded-md font-medium min-w-max hover-scale cursor-pointer h-[50px] outline-none',
          size === 'sm' && 'px-3 py-1.5 text-sm gap-1.5',
          size === 'default' && 'px-4 py-2 text-base gap-2',
          size === 'lg' && 'px-6 py-3 text-lg gap-2.5',
          size === 'icon' && 'h-10 w-10',
          variantStyles[variant],
          shadowStyles[shadowColor],
          focusStyles[shadowColor],
          variant === 'blurred' && 'rounded-full',
          className
        )}
        {...props}
      >
        {icon && iconPosition === 'left' && (
          <span className={cn('flex-shrink-0', size === 'icon' ? '' : 'mr-0')}>
            {icon}
          </span>
        )}
        
        {size !== 'icon' && children}
        {size === 'icon' && !icon && children}
        
        {icon && iconPosition === 'right' && (
          <span className={cn('flex-shrink-0', size === 'icon' ? '' : 'ml-0')}>
            {icon}
          </span>
        )}
      </button>
    </>
  );
};

export default GlowingButton