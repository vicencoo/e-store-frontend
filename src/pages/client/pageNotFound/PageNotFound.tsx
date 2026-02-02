import { useEffect, useRef } from 'react';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { Text } from '../../../components/text';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/button';

export const PageNotFound = () => {
  const countdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let timerRef = 10;
    const interval = setInterval(() => {
      timerRef -= 1;

      if (countdownRef.current) {
        countdownRef.current.textContent = `Hang tight! Returning to the home page in ${timerRef} seconds.`;
      }
      if (timerRef === 0) {
        navigate('/', { replace: true });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className='flex w-full bg-gradient-to-br from-purple-800 via-purple-600 to-blue-800 min-h-screen relative'>
      <div className='flex flex-col w-full justify-center items-center gap-7'>
        <Text
          text='404'
          size='text-9xl'
          font='font-semibold'
          className='text-white'
        />
        <div className='flex flex-col items-center justify-center gap-4'>
          <Text
            text='Ooops! Page not found'
            size='text-4xl'
            font='font-medium'
            className='text-white'
          />
          <Text
            text={
              "The page you're looking for seems to have wandered off into the digital void."
            }
            className='text-white'
            size='text-lg'
            font='font-medium'
          />
        </div>

        <Text
          ref={countdownRef}
          text={`Hang tight! Returning to the home page in 10 seconds.`}
          className='text-white'
          font='font-medium'
        />
        <Button
          name={'Back to Home'}
          bgColor='transparent'
          bgHover='transparent'
          borderHover={'#9333ea'}
          border={'#6b21a8'}
          color='white'
          onClick={() => navigate('/', { replace: true })}
          endIcon={<HomeOutlinedIcon />}
        />
      </div>

      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white rounded-full`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.3,
            }}
          />
        ))}
      </div>
    </div>
  );
};
