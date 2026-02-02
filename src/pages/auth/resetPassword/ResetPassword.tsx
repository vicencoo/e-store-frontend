import { AuthCard } from '../../../components/authCard';
import { AuthPage } from '../../../components/authPage';
import { Button } from '../../../components/button';
import { Input } from '../../../components/input';
import { Text } from '../../../components/text';
import { useResetPassword } from './useResetPassword';

export const ResetPassword = () => {
  const { submitPassword, errorMessage, handleChange } = useResetPassword();
  return (
    <AuthPage showFloatingIcons={false}>
      <AuthCard showLogo={false} welcomeText={'Enter your new password'}>
        <div className='flex flex-col gap-3'>
          {errorMessage && (
            <Text
              text={errorMessage}
              size='text-sm'
              font='font-medium'
              className='flex text-center text-red-500'
            />
          )}
          <div className='flex flex-col gap-10'>
            <Input
              label={'New password'}
              isPassword
              placeholder={'Enter your new password'}
              onChange={(e) => handleChange('password', e.target.value)}
            />
            <Input
              label={'Confirm password'}
              isPassword
              placeholder={'Confirm new password'}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
            />
            <Button
              className='h-11 transform hover:-translate-y-0.5'
              fullWidth
              name='reset password'
              bgColor='#410377'
              bgHover='#410377'
              color='white'
              onClick={submitPassword}
            />
          </div>
        </div>
      </AuthCard>
    </AuthPage>
  );
};
