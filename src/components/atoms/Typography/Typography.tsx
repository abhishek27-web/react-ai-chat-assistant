import React from 'react';
import { cn } from '@/utils/cn';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
}

export const Heading: React.FC<TypographyProps & { level?: 1 | 2 | 3 | 4 }> = ({
  children,
  level = 1,
  className,
}) => {
  const Component = `h${level}` as keyof JSX.IntrinsicElements;
  
  const styles = {
    1: 'text-3xl font-bold text-gray-900 dark:text-gray-100',
    2: 'text-2xl font-semibold text-gray-900 dark:text-gray-100',
    3: 'text-xl font-semibold text-gray-900 dark:text-gray-100',
    4: 'text-lg font-medium text-gray-900 dark:text-gray-100',
  };

  return (
    <Component className={cn(styles[level], className)}>
      {children}
    </Component>
  );
};

export const Body: React.FC<TypographyProps> = ({ children, className }) => (
  <p className={cn('text-gray-700 dark:text-gray-300', className)}>
    {children}
  </p>
);

export const Caption: React.FC<TypographyProps> = ({ children, className }) => (
  <span className={cn('text-sm text-gray-500 dark:text-gray-400', className)}>
    {children}
  </span>
);