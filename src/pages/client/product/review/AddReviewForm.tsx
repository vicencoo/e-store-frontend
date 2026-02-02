import { Text } from '../../../../components/text';
import { Button } from '../../../../components/button';
import { Card } from '../../../../components/card';
import CloseIcon from '@mui/icons-material/Close';
import RateReviewIcon from '@mui/icons-material/RateReview';
import { Input } from '../../../../components/input';
import { StarRating } from './StarRating';

export const AddReviewForm = ({
  isLogged,
  openAddReview,
  handleAddReview,
  error,
  handleSubmitReview,
  value,
  setValue,
}) => {
  return (
    <div className='flex flex-col gap-3'>
      <div className='flex items-center justify-between border-b pb-3'>
        <Text text={'Reviews'} size='text-2xl' font={'font-medium'} />
        {isLogged && (
          <Button
            name={openAddReview ? 'cancel' : 'write review'}
            icon={openAddReview ? <CloseIcon /> : <RateReviewIcon />}
            onClick={handleAddReview}
          />
        )}
      </div>
      {error && (
        <Text
          text={error}
          size='text-lg'
          className='text-red-500'
          font={'font-mono'}
        />
      )}
      {openAddReview && (
        <Card className={'my-5 border-2 border-blue-100'}>
          <form onSubmit={handleSubmitReview} className='flex flex-col gap-7'>
            <Text
              text={'Share your experience'}
              size='text-lg'
              font={'font-medium'}
            />
            <div className='flex flex-col gap-3'>
              <Text text={'Your Rating'} font={'font-mono'} />
              <div className='flex items-center gap-4'>
                <StarRating value={value} onChange={setValue} />
                {value && value > 0 && <Text text={value} font={'font-mono'} />}
              </div>
            </div>

            <Input
              label={'Your Comment'}
              multiline
              name={'comment'}
              placeholder={'Write your comment about the product'}
            />

            <div className='flex md:flex-row flex-col gap-5'>
              <Button
                name={'submit review'}
                icon={<RateReviewIcon />}
                type={'submit'}
              />
              <Button
                name={'cancel'}
                icon={<CloseIcon />}
                onClick={handleAddReview}
              />
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};
