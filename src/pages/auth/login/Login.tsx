import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/button';
import { useLogin } from './useLogin';
import { Text } from '../../../components/text';
import { AuthCard } from '../../../components/authCard';
import { Input } from '../../../components/input';
import { AuthPage } from '../../../components/authPage';

export const Login = () => {
  const navigate = useNavigate();
  const { errorMessage, handleLogin } = useLogin();
  return (
    <AuthPage>
      <AuthCard
        errorMessage={errorMessage}
        welcomeText={'Welcome Back'}
        text={'Sign in to your account to continue'}
      >
        <div className='space-y-6'>
          <form className='flex flex-col gap-6' onSubmit={handleLogin}>
            <Input
              label='Email'
              name={'email'}
              placeholder='Enter your email'
              type='email'
              height='h-12'
            />
            <div className='flex flex-col gap-1'>
              <Input
                label={'Password'}
                name={'password'}
                placeholder={'Enter your password'}
                isPassword
                height='h-12'
              />
              <span className='flex justify-end'>
                <Text
                  text={'Forgot Password'}
                  size='text-sm'
                  font='font-medium'
                  className='hover:underline text-purple-400 hover:text-purple-700 cursor-pointer transition-all duration-200'
                  onClick={() => navigate('/forgot-password')}
                />
              </span>
            </div>

            <Button
              className='h-11 transform hover:-translate-y-0.5'
              fullWidth
              name='log in'
              endIcon={<ArrowRight />}
              bgColor='#410377'
              bgHover='#410377'
              color='white'
              type={'submit'}
            />
          </form>

          <div className='flex items-center gap-1'>
            <div className='w-full border-b' />
            <span className='font-normal text-sm'>or</span>
            <div className='w-full border-b' />
          </div>
          <div className='text-center'>
            <Text className='text-gray-300'>
              Don't have an account?{' '}
              <span
                className='text-purple-400 hover:text-purple-700 font-medium transition-colors cursor-pointer'
                onClick={() => navigate('/sign-up')}
              >
                Create one now
              </span>
            </Text>
          </div>
        </div>
      </AuthCard>
    </AuthPage>
  );
};
