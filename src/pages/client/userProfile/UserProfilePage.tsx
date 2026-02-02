import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { Text } from '../../../components/text';
import { useUserProfile } from './useUserProfile';
import { Card } from '../../../components/card';
import { OrdersCard } from './OrdersCard';
import { UserProfileForm } from './UserProfileForm';
import { UserProfileView } from './UserProfileView';
import { UserProfileViewSkeleton } from './UserProfileViewSkeleton';

export const UserProfilePage = () => {
  const {
    user,
    handleEditUser,
    edit,
    handleEditMode,
    formData,
    setFormData,
    orders,
    isLoading,
  } = useUserProfile();

  return (
    <div className='container'>
      <Card className={'my-10 border'} px='px-10'>
        <div className='flex md:flex-row flex-col items-center justify-between gap-5'>
          {edit ? (
            <UserProfileForm
              formData={formData}
              handleEditUser={handleEditUser}
              setFormData={setFormData}
            />
          ) : isLoading ? (
            <UserProfileViewSkeleton />
          ) : (
            <UserProfileView
              user={user}
              handleEditMode={handleEditMode}
              isLoading={isLoading}
            />
          )}
        </div>
      </Card>

      <div className='grid md:grid-cols-2 grid-cols-1 md:gap-20 gap-10 md:mb-10 mb-5'>
        <Card px='px-10 border'>
          <div className='flex items-center gap-3 border-b pb-4'>
            <div className='bg-blue-100 rounded-md p-2.5'>
              <PersonOutlineIcon className='text-blue-500 w-5 h-5' />
            </div>
            <Text
              text={'Account Details'}
              size='text-lg'
              font='font-semibold'
            />
          </div>
          <div className='flex flex-col gap-5 pb-2 border-b'>
            <div className='flex flex-col gap-1'>
              <Text
                text={'full name'}
                className='uppercase text-grey-text'
                size='text-sm'
                font='font-mono'
              />
              <Text text={user?.username} font={'font-medium'} />
            </div>
            <div className='flex flex-col gap-1'>
              <Text
                text={'email address'}
                className='uppercase text-grey-text'
                size='text-sm'
                font='font-mono'
              />
              <Text text={user?.email} font={'font-medium'} />
            </div>
          </div>
        </Card>

        <OrdersCard orders={orders} />
      </div>
    </div>
  );
};
