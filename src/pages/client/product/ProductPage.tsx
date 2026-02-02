import { Text } from '../../../components/text';
import { Icon } from '../../../components/icon';
import { useProduct } from './useProduct';
import { Button } from '../../../components/button';
import { useCart } from '../../../context/cartContext/useCart';
import { Review } from './review/Review';
import { Image } from '../../../components/image';
import { RelatedProducts } from './relatedProducts/RelatedProducts';
import { ProductDetailsSkeleton } from './ProductDetailsSkeleton ';
import { ProductDetails } from './ProductDetails';
import { useFavorites } from '../../../context/favoriteContext/useFavorites';

export const ProductPage = () => {
  const {
    product,
    selectedOption,
    setSelectedOption,
    selectedVariant,
    setSelectedVariant,
    isModalOpen,
    setIsModalOpen,
    isLoading,
  } = useProduct();
  const { handleAddCart, error } = useCart();
  const { handleFavorites } = useFavorites();

  const imageUrl =
    selectedVariant?.variantImage ||
    selectedOption?.variantImage ||
    product.productImage;
  return (
    <div className='flex flex-col'>
      {isLoading ? (
        <ProductDetailsSkeleton />
      ) : (
        <ProductDetails
          product={product}
          img={imageUrl}
          selectedVariant={selectedVariant}
          selectedOption={selectedOption}
          onclick={() => setIsModalOpen(true)}
          onAddToCart={() =>
            handleAddCart(
              selectedVariant?._id,
              product._id,
              selectedOption?._id,
              product.brand
            )
          }
          error={error}
          handleFavorites={() => handleFavorites(product)}
        >
          {isModalOpen && (
            <div
              className='fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50'
              onClick={() => setIsModalOpen(false)}
            >
              <div
                className='bg-white p-4 rounded-lg shadow-lg'
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={imageUrl}
                  className='max-w-[80vw] max-h-[80vh] object-contain'
                />
              </div>
            </div>
          )}

          {product?.options?.length > 0 && product?.options?.[0]?.colorCode ? (
            <div className='flex gap-2 items-center flex-wrap'>
              <Text text={'Select color: '} font='font-medium' />
              {product.options.map((option) => (
                <div
                  key={option._id}
                  className={`${
                    selectedOption?._id === option._id ? 'border-2' : 'border'
                  } rounded-full w-7 h-7 cursor-pointer`}
                  style={{ backgroundColor: option.colorCode }}
                  onClick={() => setSelectedOption(option)}
                ></div>
              ))}
            </div>
          ) : (
            <div className='grid grid-cols-4 gap-4'>
              {product.options.map((option) => (
                <Button
                  key={option._id}
                  name={option.optionValue}
                  onClick={() => setSelectedOption(option)}
                  border={
                    selectedOption?._id === option._id ? 'black' : '#D5D5D5'
                  }
                  bgHover='white'
                  hoverColor='black'
                />
              ))}
            </div>
          )}

          {selectedOption?.variants?.length > 0 && (
            <div className='grid grid-cols-4 gap-4'>
              {selectedOption.variants.map((variant) => (
                <Button
                  key={variant._id}
                  name={variant.variantValue}
                  onClick={() => setSelectedVariant(variant)}
                  border={
                    selectedVariant?._id === variant._id ? 'black' : '#D5D5D5'
                  }
                  bgHover='white'
                  hoverColor='black'
                />
              ))}
            </div>
          )}

          {product.specsDetailed && (
            <div className='grid md:grid-cols-3 grid-cols-2 gap-2 items-center'>
              {product.specsDetailed.map((attribute) => (
                <div
                  key={attribute.name}
                  className='flex gap-3 items-center bg-icon-bg-gray px-2 py-3 rounded-lg'
                >
                  <Icon img={attribute?.attributeIcon} size='sm' />
                  <div className='flex flex-col'>
                    <Text
                      text={attribute?.label}
                      className='text-grey-text-2'
                      size='text-sm'
                    />
                    <Text text={attribute?.value || '-'} size='text-sm' />
                  </div>
                </div>
              ))}
            </div>
          )}
        </ProductDetails>
      )}

      <Review prodId={product._id} />
      {!isLoading && (
        <RelatedProducts
          productId={product?._id}
          brand={product?.brand}
          category={product?.category}
        />
      )}
    </div>
  );
};
