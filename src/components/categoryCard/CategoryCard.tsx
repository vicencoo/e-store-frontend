import { Card } from '../card/Card.js';
import { Icon } from '../icon/Icon.js';
import { Text } from '../text';
import { CategoryCardProps } from './types.js';

export const CategoryCard = ({ text, img, onClick }: CategoryCardProps) => {
  return (
    <div className='flex flex-col '>
      {(text || img) && (
        <Card
          className={
            'items-center justify-center py-6 cursor-pointer hover:shadow-md group hover:bg-blue-50 hover:text-blue-600 transition-all duration-300'
          }
          onClick={onClick}
        >
          <div>
            {img && (
              <Icon
                img={img}
                size={'lg'}
                className={
                  'mx-12 transition-transform duration-300 ease-in-out group-hover:scale-125 will-change-transform'
                }
              />
            )}
          </div>
          {text && (
            <Text
              text={text}
              font='font-medium'
              size='text-base'
              className='transition-transform will-change-transform duration-300 ease-in-out group-hover:scale-110 capitalize'
            />
          )}
        </Card>
      )}
    </div>
  );
};
