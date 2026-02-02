import RateReviewIcon from '@mui/icons-material/RateReview';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Text } from '../../../../components/text';
import { Button } from '../../../../components/button';
import { useReview } from './useReview';
import { AddReviewForm } from './AddReviewForm';
import { ReviewCard } from './ReviewCard';
import { ReviewAverage } from './ReviewsAverage';

export const Review = ({ prodId }) => {
  const {
    handleSubmitReview,
    error,
    openAddReview,
    setValue,
    value,
    handleAddReview,
    data,
    isLogged,
    handleLoadMore,
    reviewPage,
  } = useReview(prodId);
  const totalPages = Math.round(data.totalReviews / 2);

  return (
    <div className='container md:my-12 my-5 flex flex-col gap-8'>
      <AddReviewForm
        error={error}
        handleAddReview={handleAddReview}
        handleSubmitReview={handleSubmitReview}
        isLogged={isLogged}
        openAddReview={openAddReview}
        setValue={setValue}
        value={value}
      />

      {data.reviews && data.reviews.length > 0 && <ReviewAverage data={data} />}

      {data?.reviews && data?.reviews.length > 0 ? (
        <div className='flex flex-col gap-5'>
          {data.reviews.map((review) => (
            <ReviewCard review={review} key={review._id} />
          ))}
          <div className='flex justify-center'>
            <Button
              name={'load more'}
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleLoadMore}
              disabled={totalPages === reviewPage}
            />
          </div>
        </div>
      ) : (
        !openAddReview && (
          <div className='w-full flex flex-col gap-3 items-center justify-center rounded-lg py-10'>
            <span className='text-5xl'>
              <RateReviewIcon fontSize='inherit' />
            </span>
            <Text text={'No reviews yet'} font={'font-medium'} />
            <Text
              text={'Be the first to share your thoughts about this product'}
              font={'font-medium'}
            />
            {isLogged && (
              <Button
                name={'write first review'}
                icon={<RateReviewIcon />}
                onClick={handleAddReview}
              />
            )}
          </div>
        )
      )}
    </div>
  );
};
