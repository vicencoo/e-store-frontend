import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import { Text } from '../../components/text';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '@mui/material';
import { Image } from '../../components/image';
import { DEFAULT_URL } from '../../utils';
import { useDisclosure } from '../../hooks/useDisclosure';

export const AccountDropdown = ({ user }) => {
  const { ref: wrapperRef, isOpen, toggle } = useDisclosure();
  const isLoggedIn = user && Object.keys(user).length > 0;

  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      localStorage.removeItem('token');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error.message);
    }
  };

  const profileImage = user?.profileImage;

  return (
    <div className='relative inline-block' ref={wrapperRef}>
      {profileImage ? (
        <Avatar
          src={`${DEFAULT_URL}${profileImage}`}
          sx={{ width: 34, height: 34 }}
          onClick={toggle}
          className='cursor-pointer'
        />
      ) : (
        <IconButton onClick={toggle}>
          <PersonOutlineIcon fontSize='medium' className='text-black' />
        </IconButton>
      )}

      {isOpen && (
        <div className='absolute -right-3 w-max bg-white shadow-lg rounded-xl py-1 px-4 z-10 flex flex-col gap-4 items-start font-medium border border-blue-200'>
          {isLoggedIn && (
            <div className='flex flex-col w-full'>
              <div className='flex items-center gap-2 border-b py-3'>
                {profileImage ? (
                  <Image
                    src={profileImage}
                    className={
                      'w-10 h-10 rounded-full object-cover flex items-center justify-center'
                    }
                  />
                ) : (
                  <div className='bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center'>
                    {user?.username?.slice(0, 1) || ''}
                  </div>
                )}
                <div className='flex flex-col gap-2'>
                  <Text
                    text={user?.username}
                    className='capitalize'
                    size='text-sm'
                    font='font-semibold'
                  />
                  <Text text={user?.email} size='text-sm' font='font-medium' />
                </div>
              </div>
              <div className='flex border-b py-3'>
                <Text
                  text={'View Profile'}
                  className='w-full px-3 py-2 cursor-pointer hover:bg-categories-bg rounded-lg transition-all hover:scale-105 will-change-transform duration-200 whitespace-nowrap'
                  onClick={() => {
                    navigate('/profile');
                    toggle();
                  }}
                />
              </div>
            </div>
          )}
          {isLoggedIn ? (
            <Text
              onClick={handleLogout}
              className='w-full px-3 py-2 cursor-pointer rounded-lg transition-all hover:scale-105 will-change-transform duration-300 hover:bg-red-100 text-red-600'
            >
              <span className='flex items-center gap-3 whitespace-nowrap'>
                Logout
                <LogoutIcon fontSize='small' />
              </span>
            </Text>
          ) : (
            <div className='flex flex-col gap-1'>
              <Text
                className='w-full px-3 py-2 rounded-lg transition-all hover:scale-105 will-change-transform duration-300 hover:bg-categories-bg cursor-pointer'
                onClick={() => navigate('/login')}
              >
                <span className='flex items-center gap-3 whitespace-nowrap'>
                  Login
                  <LoginIcon />
                </span>
              </Text>
              <Text
                className='w-full px-3 py-2 rounded-lg transition-all hover:scale-105 will-change-transform duration-300 hover:bg-categories-bg cursor-pointer'
                onClick={() => navigate('/sign-up')}
              >
                <span className='flex items-center gap-3 whitespace-nowrap'>
                  Sign up
                  <AddIcon />
                </span>
              </Text>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
