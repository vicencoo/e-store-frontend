import { useNavigate } from 'react-router-dom';
import { AuthCard } from '../../../components/authCard';
import { AuthPage } from '../../../components/authPage';
import { Button } from '../../../components/button';
import { Input } from '../../../components/input';
import { Text } from '../../../components/text';
import { useForgotPassword } from './useForgotPassword';

export const ForgotPassword = () => {
  const { formRef, sendEmail, errorMessage } = useForgotPassword();
  const navigate = useNavigate();
  return (
    <AuthPage showFloatingIcons={false}>
      <AuthCard showLogo={false} welcomeText={'Enter your email'}>
        <div className='flex flex-col gap-3'>
          {errorMessage && (
            <Text
              text={errorMessage}
              size='text-sm'
              font='font-medium'
              className='flex text-center text-red-500'
            />
          )}
          <form
            className='flex flex-col gap-10'
            ref={formRef}
            onSubmit={sendEmail}
          >
            <div className='flex flex-col gap-1'>
              <Input
                label={'Email'}
                placeholder={'Enter your email'}
                name={'email'}
                type='email'
                height='h-12'
              />
              <span className='flex justify-end'>
                <Text
                  text={'Back to login'}
                  size='text-sm'
                  font='font-medium'
                  className='hover:underline text-purple-400 hover:text-purple-700 cursor-pointer transition-all duration-200'
                  onClick={() => navigate('/login')}
                />
              </span>
            </div>
            <Button
              className='h-11 transform hover:-translate-y-0.5'
              fullWidth
              name='send email'
              bgColor='#410377'
              bgHover='#410377'
              color='white'
              type={'submit'}
            />
          </form>
        </div>
      </AuthCard>
    </AuthPage>
  );
};
