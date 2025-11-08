
import React from 'react';

interface DashboardCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  titleClassName?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, children, className = '', titleClassName='' }) => {
  return (
    <div className={`
      bg-white
      border border-bleu-gris-clair rounded-xl shadow-sm
      transition-all duration-300
      hover:border-accent-bleu/60 hover:shadow-lg
      ${className}
    `}>
      {title && <h3 className={`text-lg font-display font-semibold text-bleu-nuit mb-4 px-6 pt-5 ${titleClassName}`}>{title}</h3>}
      <div className={title ? "px-6 pb-5" : ""}>{children}</div>
    </div>
  );
};

export default DashboardCard;