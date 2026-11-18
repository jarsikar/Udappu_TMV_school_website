import React from 'react';

export interface SmartCardGridProps {
  count: number;
  variant?: 'standard' | 'compact';
  className?: string;
  children: React.ReactNode;
}

/**
 * SmartCardGrid
 * Automatically arranges card sections symmetrically based on the number of available cards
 * so that no awkward orphan cards are left hanging on the last row.
 */
export function SmartCardGrid({
  count,
  variant = 'standard',
  className = '',
  children,
}: SmartCardGridProps) {
  let layoutClasses = '';

  if (count <= 0) {
    layoutClasses = 'w-full';
  } else if (count === 1) {
    layoutClasses = 'grid grid-cols-1 max-w-xl mx-auto gap-6 lg:gap-8';
  } else if (count === 2) {
    layoutClasses =
      variant === 'compact'
        ? 'grid grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto gap-6'
        : 'grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-6 lg:gap-8';
  } else if (count === 4) {
    if (variant === 'standard') {
      layoutClasses = 'grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-6 lg:gap-8';
    } else {
      layoutClasses = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';
    }
  } else {
    // count === 3 or count >= 5
    if (variant === 'compact') {
      layoutClasses =
        'flex flex-wrap justify-center items-stretch gap-6 [&>*]:w-full sm:[&>*]:w-[calc(50%-0.75rem)] lg:[&>*]:w-[calc(25%-1.125rem)]';
    } else {
      layoutClasses =
        'flex flex-wrap justify-center items-stretch gap-6 lg:gap-8 [&>*]:w-full md:[&>*]:w-[calc(50%-0.75rem)] lg:[&>*]:w-[calc(33.333%-1.35rem)]';
    }
  }

  const combinedClasses = className ? `${layoutClasses} ${className}` : layoutClasses;

  return <div className={combinedClasses}>{children}</div>;
}

export default SmartCardGrid;
