import { CardProps } from './types';

export const Card = ({
  className,
  onClick,
  px = 'px-4',
  py = 'py-6',
  width = 'w-full',
  gap = 'gap-5',
  children,
}: CardProps) => {
  return (
    <div
      className={`flex flex-col bg-white ${px} ${py} rounded-lg ${gap} ${width} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
