import { useNavigate } from 'react-router-dom';
import { Text } from '../../../components/text';

export const Payment = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col container h-full md:py-24 py-10 justify-center gap-5'>
      <span className='flex justify-center'>
        <Text text={'Payment Information'} size='text-3xl' font='font-bold' />
      </span>
      <div className='flex flex-col justify-center items-center gap-4'>
        <Text>
          We use <strong>Stripe</strong> to securely process all payments. Your
          card information is never stored on our servers.
        </Text>
        <div className='flex flex-col gap-3'>
          <Text text={'Accepted payment methods:'} />
          <ul className='list-disc list-inside mb-4'>
            <li>Credit / Debit Cards (Visa, MasterCard, American Express)</li>
          </ul>
        </div>
        <Text>
          For any issues with payments, please contact our{' '}
          <span
            onClick={() => navigate('/contact')}
            className='text-blue-400 hover:text-blue-600 underline cursor-pointer'
          >
            support team
          </span>
        </Text>
      </div>
    </div>
  );
};
