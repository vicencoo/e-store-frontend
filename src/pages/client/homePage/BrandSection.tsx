import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../../../components/button';
import { Text } from '../../../components/text';
import { Image } from '../../../components/image';
import { useBannerBrands } from '../../../context/bannerBrandsContext/useBannerBrands';

export const BrandSection = () => {
  const { bannerBrands } = useBannerBrands();
  const [fade, setFade] = useState<boolean>(false);
  const [index, setIndex] = useState<number>(0);
  const intervalRef = useRef(null);
  const colors = ['#ffffff', '#F9F9F9', '#EAEAEA', '#2C2C2C'];
  const navigate = useNavigate();
  const isLast = index === 3;
  const brand = bannerBrands[index];

  const resetInterval = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 4000);
  };

  const nextSlide = () => {
    setFade(true);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % bannerBrands.length);
      setFade(false);
      resetInterval();
    }, 250);
  };

  const prevSlide = () => {
    setFade(true);
    setTimeout(() => {
      setIndex(
        (prev) => (prev - 1 + bannerBrands.length) % bannerBrands.length
      );
      setFade(false);
      resetInterval();
    }, 250);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <>
      <div
        key={brand?._id}
        className={`md:hidden flex w-full flex-col gap-3 h-full px-8 pt-10 pb-8 items-center relative 
    transition-opacity duration-500 
    ${fade ? 'opacity-20' : 'opacity-100'}`}
        style={{ backgroundColor: colors[index % colors.length] }}
      >
        <ArrowBackIosIcon
          className='absolute left-2 top-1/2 -translate-y-3/4 cursor-pointer'
          onClick={prevSlide}
        />
        <ArrowForwardIosIcon
          className='absolute right-0 top-1/2 -translate-y-3/4 cursor-pointer'
          onClick={nextSlide}
        />
        <div>
          <Image
            src={brand?.brandImage}
            className={'w-[250px] h-[250px] object-contain'}
          />
        </div>
        <div className='flex flex-col gap-4 items-center'>
          <Text
            text={brand?.brand}
            size='text-4xl'
            font='font-light'
            className={`${isLast ? 'text-white' : 'text-black'} capitalize`}
          />
          <Text
            text={brand?.description}
            size='text-sm'
            font='font-medium'
            className={'text-light-gray'}
          />
          <span>
            <Button
              name={'shop now'}
              border={isLast ? 'white' : 'black'}
              borderHover={isLast ? 'white' : 'black'}
              bgColor={'transparent'}
              bgHover={'transparent'}
              color={isLast ? 'white' : 'black'}
              hoverColor={isLast ? 'white' : 'black'}
              onClick={() => navigate(brand.url)}
            />
          </span>
        </div>
        <div className='flex items-center justify-center gap-5 pt-5'>
          {bannerBrands.map((brand, indx) => (
            <div
              key={brand._id}
              className={`w-5 h-5 border border-blue-300 rounded-full flex cursor-pointer ${
                index === indx
                  ? ' bg-black ring-4 ring-white ring-inset'
                  : 'bg-white'
              } `}
              onClick={() => {
                if (index === indx) return;
                setFade(true);
                setTimeout(() => {
                  setIndex(indx);
                  setFade(false);
                  resetInterval();
                }, 250);
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className='hidden md:grid grid-cols-4 w-full'>
        {bannerBrands &&
          bannerBrands.length === 4 &&
          bannerBrands.slice(0, 4).map((brand, index) => {
            const isLast = index === bannerBrands.slice(0, 4).length - 1;
            return (
              <div
                key={brand._id}
                className='flex flex-col gap-3 h-full px-8 pt-10 pb-14'
                style={{ backgroundColor: colors[index % colors.length] }}
              >
                <div>
                  <Image
                    src={brand.brandImage}
                    className={'w-[250px] h-[250px] object-contain'}
                  />
                </div>
                <div className='flex flex-col gap-4'>
                  <Text
                    text={brand.brand}
                    size='text-4xl'
                    font='font-light'
                    className={`${
                      isLast ? 'text-white' : 'text-black'
                    } capitalize`}
                  />
                  <Text
                    text={brand.description}
                    size='text-sm'
                    font='font-medium'
                    className={'text-light-gray'}
                  />
                  <span>
                    <Button
                      name={'shop now'}
                      border={isLast ? 'white' : 'black'}
                      borderHover={isLast ? 'white' : 'black'}
                      bgColor={'transparent'}
                      bgHover={'transparent'}
                      color={isLast ? 'white' : 'black'}
                      hoverColor={isLast ? 'white' : 'black'}
                      onClick={() => navigate(brand.url)}
                    />
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
};
