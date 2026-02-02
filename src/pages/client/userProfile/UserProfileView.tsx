import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { Image } from '../../../components/image';

export const UserProfileView = ({ user, handleEditMode, isLoading }) => {
  const createdAt = user?.createdAt;
  const formatted = new Date(createdAt).toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className='flex md:flex-row flex-col md:items-center items-start justify-between md:gap-0 gap-6 w-full'>
      <div className='flex md:flex-row flex-col gap-10 items-center'>
        {user?.profileImage ? (
          <Image
            src={user.profileImage}
            className={'w-28 h-28 rounded-full object-cover'}
          />
        ) : (
          <div className='w-28 h-28 rounded-full bg-blue-300 flex justify-center items-center text-7xl uppercase shrink-0'>
            {user?.username?.slice(0, 2) || ''}
          </div>
        )}

        <div className='flex flex-col gap-4'>
          <Text
            text={user?.username}
            className='capitalize'
            font='font-semibold'
          />
          <div className='flex items-center gap-1'>
            <MailOutlineIcon fontSize='small' className='text-grey-text' />
            <Text text={user?.email} />
          </div>

          <div className='flex items-center gap-1'>
            <CalendarTodayIcon fontSize='small' className='text-grey-text' />
            <Text
              text={`Member since ${formatted}`}
              className='text-grey-text'
              size='text-sm'
            />
          </div>
        </div>
      </div>

      <div className='flex w-full md:justify-end justify-center'>
        <Button name={'Edit Profile'} onClick={handleEditMode} />
      </div>
    </div>
  );
};
