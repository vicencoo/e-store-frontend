import { useNavigate } from 'react-router-dom';
import { Text } from '../text';
import { AuthCardProps } from './types';

export const AuthCard = ({
  errorMessage,
  welcomeText,
  text,
  showLogo = true,
  children,
}: AuthCardProps) => {
  const navigate = useNavigate();
  return (
    <div className='flex items-center justify-center p-8'>
      <div className='w-full max-w-md'>
        <div className='bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20'>
          <div className='text-center mb-8'>
            {showLogo && (
              <div className='inline-block p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl mb-4'>
                <div
                  className='text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer'
                  onClick={() => navigate('/')}
                >
                  E-Store
                </div>
              </div>
            )}
            <div className='flex flex-col'>
              <Text
                text={welcomeText}
                size='text-2xl'
                font='font-bold'
                className='mb-2 text-white/70'
              />
              <Text text={text} />
              {errorMessage && (
                <div className='flex items-center justify-center py-3'>
                  <Text text={errorMessage} color={'text-red-500'} />
                </div>
              )}
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
