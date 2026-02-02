import { ProductCard } from '../../../../components/productCard';
import { useRelatedProducts } from './useRelatedProducts';
import { Text } from '../../../../components/text';
import { useFavorites } from '../../../../context/favoriteContext/useFavorites';

export const RelatedProducts = ({ productId, brand, category }) => {
  const { products } = useRelatedProducts(productId, brand, category);
  const { handleFavorites } = useFavorites();

  return (
    products &&
    products.length > 0 && (
      <div className='container flex flex-col gap-5 md:my-10 my-5'>
        <div className='flex flex-col'>
          <Text text={'Related Products'} size='text-lg' font='font-medium' />
          <div className='flex h-[2px] bg-gradient-to-r from-dark-blue to-transparent max-w-[160px] rounded-xl' />
        </div>
        <div className='grid md:grid-cols-4 grid-cols-2 gap-4'>
          {products.map((product) => (
            <ProductCard
              key={product._id}
              prod={product}
              handleFavorites={() => handleFavorites(product)}
            />
          ))}
        </div>
      </div>
    )
  );
};
