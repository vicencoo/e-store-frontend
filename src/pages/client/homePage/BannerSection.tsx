import { useEffect, useState } from 'react';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { useNavigate } from 'react-router-dom';
import { axios } from '../../../api';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { BannerSectionSkeleton } from './BannerSectionSkeleton';
import { Image } from '../../../components/image';

type Banner = {
  _id?: string;
  bannerTitle: string;
  bannerName: string;
  bannerDescription: string;
  bannerImage: string;
  mainBanner: boolean;
  url: 'string';
};

export const BannerSection = () => {
  const [mainBanner, setMainBanner] = useState<Banner | null>(null);
  const [banners, setBanners] = useState<Banner[] | null>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const getMainBanner = async () => {
    try {
      const res = await axios.get('/main-banner');
      setMainBanner(res.data);
    } catch (err) {
      console.error('Error getting main banner', err);
    } finally {
      setIsLoading(false);
    }
  };

  const displayBanners = async () => {
    try {
      const res = await axios.get('/display-banners');
      setBanners(res.data);
    } catch (err) {
      console.error('Error getting banners', err);
    }
  };

  useEffect(() => {
    getMainBanner();
    displayBanners();
  }, []);

  if (isLoading) {
    return <BannerSectionSkeleton />;
  }

  return (
    <div className='flex flex-col w-full'>
      {mainBanner && Object.keys(mainBanner).length > 0 && (
        <div className='flex bg-black-banner w-full h-full '>
          <div className='grid md:grid-cols-2 grid-cols-1 gap-3 container py-5'>
            <div className='flex flex-col gap-6 md:py-20 md:items-start items-center justify-center'>
              <Text
                text={mainBanner.bannerTitle}
                className='text-light-gray capitalize'
                size='md:text-2xl text-xl'
                font='font-semibold'
              />
              <Text
                text={mainBanner.bannerName}
                size='md:text-6xl text-3xl'
                className='text-white capitalize'
              />
              <Text
                text={mainBanner.bannerDescription}
                className='text-light-gray capitalize'
                size='md:text-lg'
                font='font-medium'
              />
              <span className='flex'>
                <Button
                  name='shop now'
                  border='white'
                  color='white'
                  borderHover='white'
                  hoverColor='white'
                  bgColor='transparent'
                  bgHover='transparent'
                  onClick={() => navigate(mainBanner.url)}
                  endIcon={<ShoppingBagIcon className='text-purple-300' />}
                />
              </span>
            </div>
            <div className='flex justify-center items-center'>
              <Image
                src={mainBanner.bannerImage}
                className={' md:h-[500px] h-[250px] w-full object-contain'}
              />
            </div>
          </div>
        </div>
      )}
      {banners && banners.length >= 2 && (
        <div className='grid md:grid-cols-2 grid-cols-1 bg-categories-bg'>
          {banners.slice(0, 4).map((banner, index) => {
            const colors = ['#ffffff', '#EDEDED', '#F9F9F9', '#353535'];
            return (
              <div
                key={banner._id}
                className='flex justify-center items-center py-6 h-72 overflow-hidden'
                style={{ backgroundColor: colors[index % colors.length] }}
              >
                <div className='flex-1'>
                  <Image
                    src={banner.bannerImage}
                    className={'w-3/4 h-3/4 object-contain'}
                  />
                </div>
                <div className='flex-1'>
                  <div className='flex flex-col gap-2'>
                    <Text
                      text={banner.bannerTitle}
                      className={'capitalize text-light-gray'}
                      size='size-lg'
                      font='font-medium'
                    />
                    <Text
                      text={banner.bannerName}
                      className={`capitalize ${
                        index === 3 ? 'text-white' : 'text-black'
                      }`}
                      size='text-3xl'
                      font='font-medium'
                    />
                    <Text
                      text={banner.bannerDescription}
                      className='capitalize text-light-gray'
                      size='size-md'
                      font='font-medium'
                    />
                    <span className='flex'>
                      <Button
                        name={'shop now'}
                        border={index === 3 ? 'white' : 'black'}
                        color={index === 3 ? 'white' : 'black'}
                        borderHover={index === 3 ? 'white' : 'black'}
                        hoverColor={index === 3 ? 'white' : 'black'}
                        bgColor='transparent'
                        bgHover='transparent'
                        onClick={() => navigate(banner.url)}
                      />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
