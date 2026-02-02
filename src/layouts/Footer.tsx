import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate } from 'react-router-dom';
import { cyber } from '../assets/icons';
import { Icon } from '../components/icon/Icon';
import { Text } from '../components/text';
import { useBannerBrands } from '../context/bannerBrandsContext/useBannerBrands';

const SERVICE_OPTIONS = [
  { text: 'How to place an order', navigate: '/how-to-order' },
  { text: 'Payment', navigate: '/payment-info' },
];

const MEDIA_ICONS = [
  { id: 1, icon: <TwitterIcon />, url: 'https://twitter.com' },
  { id: 2, icon: <FacebookIcon />, url: 'https://facebook.com' },
  {
    id: 3,
    icon: <InstagramIcon />,
    url: 'https://instagram.com',
  },
  { id: 4, icon: <WhatsAppIcon />, url: 'https://wa.me/355695743297' },
];

export const Footer = () => {
  const navigate = useNavigate();
  const { bannerBrands } = useBannerBrands();

  return (
    <div className='bg-black text-white md:py-24 py-10 w-full'>
      <div className='container grid md:grid-cols-3 grid-cols-1 gap-5 items-center justify-items-center'>
        <div className='flex flex-col gap-6 w-full md:items-start items-center'>
          <Icon
            icon={cyber}
            className='cursor-pointer'
            size='2xl'
            onClick={() => navigate('/')}
          />
          <Text size='text-sm' color={'text-grey-text-2'}>
            {`We are a website that offers you every `}
            <br />
            {`technical product that you are looking for.`}
          </Text>
        </div>

        <div className='flex flex-col gap-2 w-full md:items-start items-center'>
          <Text text={'Services'} font={'font-semibold'} />
          {SERVICE_OPTIONS.map((option, index) => (
            <Text
              key={index}
              text={option.text}
              size={'text-sm'}
              color={'text-grey-text-2'}
              className='cursor-pointer hover:underline hover:text-white'
              onClick={() => navigate(option.navigate)}
            />
          ))}
        </div>

        <div className='flex flex-col gap-2 w-full md:items-start items-center'>
          <Text text={'Top Brands'} font={'font-semibold'} />
          {bannerBrands.map((brand) => {
            return (
              <Text
                key={brand._id}
                text={brand.brand}
                size={'text-sm'}
                color={'text-grey-text-2'}
                className='cursor-pointer hover:underline hover:text-white capitalize'
                onClick={() => navigate(brand.url)}
              />
            );
          })}
        </div>
      </div>
      <div className='flex items-center md:justify-start justify-center container gap-10 pt-10'>
        {MEDIA_ICONS.map((mediaIcon) => (
          <Icon
            icon={mediaIcon.icon}
            key={mediaIcon.id}
            className={'cursor-pointer'}
            onClick={() => window.open(mediaIcon.url, '_blank')}
          />
        ))}
      </div>
    </div>
  );
};
