import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { Card } from '../../../components/card';
import { useNavigate } from 'react-router-dom';

export const SuccessfulOrder = () => {
  const navigate = useNavigate();
  return (
    <div className='flex justify-center md:py-20 py-6 container'>
      <Card
        width='md:w-3/5 sm:w-3/4 w-full'
        className={'items-center'}
        gap='md:gap-10 gap-6'
        px='px-10'
      >
        <div className='flex py-2' style={{ fontSize: '80px', height: '80px' }}>
          <CheckCircleIcon fontSize='inherit' className='text-green-500' />
        </div>
        <Text
          text={'Payment Successful'}
          size='text-3xl'
          font='font-semibold'
        />
        <Text
          text={
            'Your payment has been successfully processed. Now you can go to the homepage and discover new products'
          }
          font='font-medium'
          className='text-dark-gray'
        />
        <Button
          name={'continue shopping'}
          fullWidth
          onClick={() => navigate('/')}
          endIcon={<ShoppingBagIcon className='text-purple-400' />}
        />
      </Card>
    </div>
  );
};
