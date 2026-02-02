import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import { Image } from '../../../components/image';
import { Text } from '../../../components/text';

export const CartProduct = ({
  product,
  removeOneFromCart,
  handleAddCart,
  handleDeleteCart,
}) => {
  const qty = product?.quantity || 1;
  const unitPrice =
    product?.variant?.discountPrice ||
    product?.variant?.price ||
    product?.option?.relatedPrice ||
    product?.discountPrice ||
    product?.price;
  const linePrice = unitPrice * qty;

  const imageUrl = product?.option?.variantImage || product?.productImage;
  return (
    <div className='flex  h-fit gap-4 border-b md:py-8 py-5'>
      <Image src={imageUrl} className={'w-20 h-20 object-contain'} />
      <div className='flex w-full md:items-center md:flex-row flex-col gap-2 md:justify-between'>
        <div className='flex flex-col gap-2 capitalize'>
          <Text font={'font-medium'}>
            {product?.brand} {product?.title} {product?.option?.optionValue}
          </Text>
          {product?.variant?.variantValue && (
            <Text text={`#${product?.variant?.variantValue}`} size='text-sm' />
          )}
        </div>
        <div className='flex items-center gap-5'>
          <div className='flex gap-2 items-center'>
            <RemoveIcon
              className='cursor-pointer'
              onClick={() =>
                removeOneFromCart(
                  product?.variant?._id ||
                    product?.option?._id ||
                    product?.productId
                )
              }
            />
            <div className='border border-counter-border px-4 py-2 rounded-md flex items-center justify-center'>
              <Text text={qty} font={'font-medium'} />
            </div>
            <AddIcon
              className='cursor-pointer'
              onClick={() =>
                handleAddCart(
                  product?.variant?._id,
                  product?.productId,
                  product?.option?._id
                )
              }
            />
          </div>
          <Text text={`€${linePrice}`} size='text-xl' font={'font-medium'} />
          <CloseIcon
            fontSize='small'
            className='cursor-pointer hover:text-red-500'
            onClick={() => handleDeleteCart(product._id)}
          />
        </div>
      </div>
    </div>
  );
};
