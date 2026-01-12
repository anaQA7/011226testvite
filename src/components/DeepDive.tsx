import React from 'react';

interface DeepDiveProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function DeepDive({ 
  title = "Deep Dive", 
  description, 
  children,
  className = ""
}: DeepDiveProps) {
  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-[#2B2B2B] mb-2">{title}</h2>
      {description && (
        <p className="text-gray-600 mb-4">{description}</p>
      )}
      <div className="mt-4">
        {children}
      </div>
    </div>
  );
}
