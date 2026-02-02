import { Text } from '../../../../components/text';
import { StarRating } from './StarRating';

type ReviewData = {
  ratingAverage: number;
  totalReviews: number;
  ratingCounts: Record<string, number>;
};

export const ReviewAverage = ({ data }: { data: ReviewData }) => {
  return (
    <div className='md:grid md:grid-cols-10 flex flex-col items-center md:gap-0 gap-3'>
      <div className='flex md:flex-col flex-row bg-gray md:w-44 w-full h-44 rounded-3xl p-7 items-center md:justify-between md:gap-0 gap-5 col-span-2'>
        <div className='flex flex-col items-center gap-3'>
          <Text text={data.ratingAverage} size='text-5xl' font='font-medium' />
          <Text
            text={`of ${data.totalReviews} reviews`}
            className='text-grey-text-2'
          />
        </div>
        <StarRating readOnly value={data.ratingAverage} />
      </div>

      <div className='md:col-span-8 col-span-12 flex flex-col gap-2'>
        {data?.ratingCounts &&
          Object.entries(data.ratingCounts).map(([rating, count]) => {
            const percentage = Math.round(
              (Number(count) / Number(data.totalReviews)) * 100
            );
            return (
              <div
                key={rating}
                className='grid md:grid-cols-8 grid-cols-12  gap-3 items-center'
              >
                <Text
                  text={rating}
                  className='md:col-span-1 col-span-4 capitalize text-nowrap'
                  size='text-sm'
                  font='font-medium'
                />

                <div className='md:col-span-6 col-span-7 h-1 bg-gray rounded-2xl overflow-hidden'>
                  <div
                    className='bg-yellow-500 h-1 rounded-2xl'
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <Text text={count} className='col-span-1' size='text-xs' />
              </div>
            );
          })}
      </div>
    </div>
  );
};
