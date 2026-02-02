import { Image } from '../../../../components/image';
import { StarRating } from './StarRating';
import { Card } from '../../../../components/card';
import { Text } from '../../../../components/text';

export const ReviewCard = ({ review }) => {
  const createdAt = review.createdAt;
  const date = new Date(createdAt);
  const formattedDate = date.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  return (
    <Card
      className={
        'px-4 pt-6 border border-gray hover:shadow-md transition-all duration-300'
      }
    >
      <div className='flex gap-5'>
        {review?.userId?.profileImage ? (
          <Image
            src={review.userId.profileImage}
            className={'w-14 h-14 rounded-full object-cover'}
          />
        ) : (
          <div className='w-14 h-14 rounded-full bg-blue-300 flex justify-center items-center text-2xl font-semibold uppercase'>
            {review?.userId?.username?.slice(0, 2) || ''}
          </div>
        )}
        <div className='flex flex-col gap-2 w-full'>
          <div className='flex flex-col gap-2'>
            <div className='flex w-full items-center justify-between'>
              <Text
                text={review?.userId?.username}
                font={'font-bold'}
                className='capitalize'
              />
              <span>
                <Text text={formattedDate} className='text-grey-text-2' />
              </span>
            </div>
            <StarRating readOnly value={review.rating} />
          </div>
          <Text
            text={review.comment}
            font={'font-medium'}
            className='text-dark-gray'
          />
        </div>
      </div>
    </Card>
  );
};
