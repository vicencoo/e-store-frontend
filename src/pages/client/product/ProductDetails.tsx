import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import StorefrontIcon from '@mui/icons-material/Storefront';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useEffect, useState } from 'react';
import { Card } from '../../../components/card';
import { Image } from '../../../components/image';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';

export const ProductDetails = ({
  img,
  onclick,
  onAddToCart,
  error,
  handleFavorites,
  product,
  selectedOption,
  selectedVariant,
  children,
}) => {
  const [isFav, setIsFav] = useState(product?.isFavorite);

  useEffect(() => {
    setIsFav(product?.isFavorite);
  }, [product?.isFavorite]);

  const handleIsFavorite = () => {
    setIsFav(!isFav);
    handleFavorites();
  };

  const price =
    selectedVariant?.price || selectedOption?.relatedPrice || product.price;

  const amount =
    product?.amount || selectedVariant?.amount || selectedOption?.totalAmount;

  const discountPrice = selectedVariant?.discountPrice || product.discountPrice;
  return (
    <Card px='px-0' py='py-0'>
      <div className='grid md:grid-cols-2 grid-cols-1 gap-3 container md:py-10 py-6'>
        <div className='flex w-full h-auto items-center'>
          <div className='inline-block'>
            <Image src={img} className={'cursor-pointer'} onClick={onclick} />
          </div>
        </div>
        <div className='flex flex-col md:gap-6 gap-4'>
          {error && (
            <Text
              text={error}
              size='text-lg'
              font={'font-mono'}
              className='text-red-600 capitalize'
            />
          )}
          <Text
            text={`${product?.brand?.brand} ${product?.title}`}
            size='md:text-4xl text-2xl'
            font={'font-bold'}
            className='leading-10 capitalize'
          />

          {discountPrice ? (
            <div className='flex items-center gap-4'>
              <Text
                text={`${price}€`}
                size='md:text-3xl text-xl'
                font={'font-medium'}
                className=' text-red-500 line-through'
              />
              <Text
                text={`${discountPrice}€`}
                size='md:text-3xl text-xl'
                font={'font-medium'}
              />
            </div>
          ) : (
            <Text
              text={`${price}€`}
              size='md:text-3xl text-xl'
              font={'font-medium'}
            />
          )}

          {children}

          <div>
            <Text
              text={product?.description}
              size='text-sm'
              color={'text-grey-text'}
            />
          </div>

          <div className='grid md:grid-cols-2 grid-cols-1 gap-4'>
            <Button
              name={isFav ? 'Remove From Favorites' : 'Add to Favorites'}
              onClick={handleIsFavorite}
              hoverColor={'black'}
              bgHover='white'
            />
            <Button
              name={'Add to cart'}
              color='white'
              bgColor='black'
              onClick={onAddToCart}
            />
          </div>

          <div className='grid grid-cols-3 gap-8 text-nowrap'>
            <div className='flex md:flex-row flex-col gap-4'>
              <div className='bg-icon-bg-gray p-4 rounded-lg flex items-center justify-center'>
                <LocalShippingIcon fontSize='small' />
              </div>
              <div className='flex flex-col items-start justify-center gap-2'>
                <Text
                  text={'Free Delivery'}
                  size='text-sm'
                  color={'text-grey-text-2'}
                  className='leading-6'
                />
                <Text text={'10-14 days'} size='text-sm' />
              </div>
            </div>

            <div className='flex md:flex-row flex-col gap-4 '>
              <div className='bg-icon-bg-gray p-4 rounded-lg flex items-center justify-center'>
                <StorefrontIcon fontSize='small' />
              </div>
              <div className='flex flex-col items-start justify-center gap-2'>
                <Text
                  text={'In Stock'}
                  size='text-sm'
                  color={'text-grey-text-2'}
                />
                <Text text={amount} size='text-sm' />
              </div>
            </div>

            <div className='flex md:flex-row flex-col gap-4 '>
              <div className='bg-icon-bg-gray p-4 rounded-lg flex items-center justify-center'>
                <VerifiedIcon fontSize='small' />
              </div>
              <div className='flex flex-col items-start justify-center gap-2'>
                <Text
                  text={'Guaranteed'}
                  size='text-sm'
                  color={'text-grey-text-2'}
                />
                <Text text={'2 years'} size='text-sm' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
