import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/button';
import { useSignup } from './useSignup';
import { AuthCard } from '../../../components/authCard';
import { Input } from '../../../components/input/Input';
import { AuthPage } from '../../../components/authPage';

export const Signup = () => {
  const navigate = useNavigate();
  const { errorMessage, handleChange, handleSubmit } = useSignup();
  return (
    <AuthPage>
      <AuthCard errorMessage={errorMessage} welcomeText={'Create your account'}>
        <div className='space-y-6'>
          <form className='flex flex-col gap-6' onSubmit={handleSubmit}>
            <Input
              label='Email'
              name={'email'}
              placeholder='Enter your email'
              type='email'
              onChange={handleChange}
              height='h-12'
            />
            <Input
              label='Username'
              name={'username'}
              placeholder='Enter your full name'
              type='text'
              onChange={handleChange}
              height='h-12'
            />
            <div className='flex gap-3'>
              <Input
                label={'Password'}
                name={'password'}
                placeholder={'Enter your password'}
                isPassword
                onChange={handleChange}
                height='h-12'
              />
              <Input
                label={'Confirm Password'}
                name={'confirmPassword'}
                placeholder={'Confirm your password'}
                isPassword
                onChange={handleChange}
                height='h-12'
              />
            </div>

            <Button
              className='h-11 transform hover:-translate-y-0.5'
              fullWidth
              name='Sign up'
              endIcon={<ArrowRight />}
              bgColor='#410377'
              bgHover='#410377'
              color='white'
              type={'submit'}
            />
          </form>

          <div className='flex items-center gap-1'>
            <div className='w-full border-b'></div>
            <span className='font-normal text-sm'>or</span>
            <div className='w-full border-b'></div>
          </div>

          <div className='text-center'>
            <p className='text-gray-300'>
              Already have an account?
              <span
                className='text-purple-400 hover:text-purple-300 font-medium transition-colors cursor-pointer'
                onClick={() => navigate('/login')}
              >
                Login now
              </span>
            </p>
          </div>
        </div>
      </AuthCard>
    </AuthPage>
  );
};
