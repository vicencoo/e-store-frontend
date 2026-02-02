import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { Image } from '../../../components/image';
import { IMAGE_DATA } from '../../../utils';

export const PromoBanner = ({ navigate, description }) => {
  return (
    <div className='bg-gradient-to-r from-dark-gray to-black w-full flex items-center justify-center md:pt-40 md:pb-20 py-24 relative overflow-hidden'>
      <div className='flex flex-col items-center gap-10'>
        <div className='flex flex-col items-center gap-3'>
          <Text
            color={'text-white'}
            size='md:text-7xl text-3xl'
            font={'font-thin'}
          >
            Big <span className='font-bold'>Sales</span>
          </Text>
          <Text
            text={description}
            className='md:text-lg text-base font-medium text-stone-400'
          />
        </div>
        <Button
          name={'Shop Now'}
          bgColor='transparent'
          color='white'
          border='white'
          onClick={navigate}
          endIcon={<ShoppingBagIcon className='text-purple-300' />}
        />
      </div>

      {IMAGE_DATA.map((item, index) => (
        <Image img={item.src} className={item.className} key={index} />
      ))}
    </div>
  );
};
