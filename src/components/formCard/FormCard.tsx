import { FormCardProps } from './types';

export const FormCard = ({ className, children }: FormCardProps) => {
  return (
    <div
      className={`flex flex-col bg-white shadow-sm shadow-blue-50 border border-blue-100 rounded-xl md:w-3/5 w-full h-full px-3 py-5 ${className}`}
    >
      {children}
    </div>
  );
};
