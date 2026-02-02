import { useState } from 'react';
import { cyber } from '../../assets/icons';
import { Icon } from '../../components/icon/Icon';
import { Text } from '../../components/text';
import { useNavigate } from 'react-router-dom';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { CartWidget } from './CartWidget';
import { FavouriteWidget } from './FavuriteWidget';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { SearchBar } from './SearchBar';
import { AccountDropdown } from './AccountDropdown';
import { MENU_ITEMS } from '../../utils';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useCurrentUser();

  const handleOpenMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const navigate = useNavigate();

  return (
    <div className='bg-white w-full shadow-md sticky top-0 z-50'>
      <div className='flex items-center justify-between container py-4'>
        <Icon
          icon={cyber}
          size={'2xl'}
          className='cursor-pointer hidden md:flex'
          onClick={() => {
            navigate('/');
          }}
        />

        <div className='hidden lg:flex'>
          <SearchBar />
        </div>

        <div className='hidden md:flex items-center gap-14 text-gray-400'>
          {MENU_ITEMS.map((item) => (
            <Text
              key={item.path}
              text={item.label}
              font={'font-medium'}
              className={`hover:text-black cursor-pointer transition-all  duration-300 hover:scale-110 will-change-transform ${
                location.pathname === item.path
                  ? 'text-black scale-110'
                  : 'text-grey-text'
              }`}
              onClick={() => navigate(item.path)}
            />
          ))}
        </div>

        <div className='hidden md:flex items-center gap-8'>
          <FavouriteWidget />
          <CartWidget />
          <AccountDropdown user={user} />
        </div>
        <div className='md:hidden ml-auto flex items-center gap-5'>
          <div className='md:hidden flex items-center gap-9'>
            <FavouriteWidget />
            <CartWidget />
            <AccountDropdown user={user} />
          </div>

          <KeyboardArrowDownIcon
            onClick={handleOpenMenu}
            className={`transition-transform duration-[800ms] ${
              mobileMenuOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </div>
      <div
        className={`md:hidden bg-white w-full shadow-md flex flex-col container items-end gap-4
    overflow-hidden transition-all duration-500 ease-in-out
    ${
      mobileMenuOpen
        ? 'max-h-[400px] opacity-100 translate-y-0'
        : 'max-h-0 opacity-0 -translate-y-2'
    }`}
      >
        {MENU_ITEMS.map((item) => (
          <Text
            key={item.path}
            text={item.label}
            font={'font-medium'}
            className='hover:text-white hover:bg-black px-4 py-1 rounded-lg cursor-pointer'
            onClick={() => {
              navigate(item.path);
            }}
          />
        ))}
      </div>
    </div>
  );
};
