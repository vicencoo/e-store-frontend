import { Smartphone, Headphones, Laptop, Camera, Gamepad2 } from 'lucide-react';
import { FloatingProductProps } from './types';

const FloatingProduct = ({
  icon: Icon,
  className,
  delay = 0,
}: FloatingProductProps) => (
  <div
    className={`absolute bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/20 ${className}`}
    style={{
      animation: `float 6s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }}
  >
    <Icon className='h-8 w-8 text-white/80' />
  </div>
);

export const FloatingProductIcons = () => {
  return (
    <>
      <div className='relative w-full h-full flex items-center justify-center'>
        <FloatingProduct
          icon={Smartphone}
          className='top-20 left-16 rotate-12'
          delay={0}
        />
        <FloatingProduct
          icon={Headphones}
          className='top-32 right-20 -rotate-12'
          delay={1}
        />
        <FloatingProduct
          icon={Laptop}
          className='bottom-40 left-8 rotate-6'
          delay={2}
        />
        <FloatingProduct
          icon={Camera}
          className='bottom-20 right-16 -rotate-6'
          delay={3}
        />
        <FloatingProduct
          icon={Gamepad2}
          className='top-60 left-1/3 rotate-12'
          delay={5}
        />
      </div>
    </>
  );
};
