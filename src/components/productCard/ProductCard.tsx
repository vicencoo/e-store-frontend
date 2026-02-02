import { useNavigate } from 'react-router-dom';
import { Card } from '../card';
import { Text } from '../text';
import { FavoriteToggle } from '../favoriteToggle';
import { Button } from '../button';
import { ProductCardProps } from './types';
import { Image } from '../image';

export const ProductCard = ({
  handleFavorites,
  className,
  prod,
}: ProductCardProps) => {
  const navigate = useNavigate();

  const img = prod?.productImage || prod?.options?.[0]?.variantImage;

  // const price = Number(prod?.price);
  const price = Number(prod?.options?.[0]?.relatedPrice) || Number(prod?.price);

  const discountPrice = Number(
    prod?.discountPrice || prod?.options?.[0]?.variants?.[0]?.discountPrice
  );

  const discountPercentage =
    price && discountPrice
      ? Math.round(((price - discountPrice) / price) * 100)
      : null;

  const variant = prod?.options[0]?.variants?.[0]?.variantValue;
  const option = prod?.options[0]?.optionValue;

  return (
    <Card
      className={`h-full relative hover:shadow-lg transition-all will-change-transform duration-300 cursor-pointer transform md:hover:-translate-y-2 hover:-translate-y-0.5 ${className}`}
      onClick={() => navigate(`/view-product/${prod._id}`)}
    >
      <div className='flex flex-col gap-4 h-full'>
        <div className='flex items-center justify-between w-full'>
          {discountPercentage ? (
            <Text
              text={`-${discountPercentage}%`}
              className='bg-red-500 px-2 py-1 rounded-xl text-white'
              size='text-sm'
              font='font-medium'
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <Text className='invisible' />
          )}
          <div onClick={(e) => e.stopPropagation()}>
            <FavoriteToggle
              onChange={handleFavorites}
              checked={prod?.isFavorite}
            />
          </div>
        </div>

        <div className='flex justify-center'>
          <Image src={img} className={'object-contain w-[160px] h-[160px]'} />
        </div>

        <div className='flex text-center justify-center w-full'>
          <Text font={'font-semibold'} className='capitalize'>
            {prod?.brand?.brand} {prod?.title} {option} {variant}
          </Text>
        </div>

        <div className='mt-auto flex flex-col gap-4'>
          {discountPrice ? (
            <div className='flex items-center justify-center gap-6'>
              <Text
                text={`${price}€`}
                font={'font-bold'}
                size='text-2xl'
                className='text-center text-red-500 line-through'
              />
              <Text
                text={`${discountPrice}€`}
                font={'font-bold'}
                size='text-2xl'
                className='text-center'
              />
            </div>
          ) : (
            <Text
              text={`${price}€`}
              font={'font-bold'}
              size='text-2xl'
              className='text-center'
            />
          )}

          <Button
            name={'View Details'}
            bgColor={'black'}
            color={'white'}
            fullWidth={true}
            onClick={() => navigate(`/view-product/${prod._id}`)}
          />
        </div>
      </div>
    </Card>
  );
};
