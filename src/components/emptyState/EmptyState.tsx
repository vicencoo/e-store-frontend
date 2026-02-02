import { Image } from '../image';
import { Text } from '../text';
import { EmptyStateProps } from './types.js';

export const EmptyState = ({ text, imgClasses, height }: EmptyStateProps) => {
  return (
    <div
      className={`flex w-full ${
        height ? height : null
      } flex-col items-center justify-center gap-3`}
    >
      <Image img={'/img/no-products-found.png'} className={`${imgClasses}`} />
      <Text size='text-lg' font='font-medium' className='text-slate-500'>
        {text}
      </Text>
    </div>
  );
};
