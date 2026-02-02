import { useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { Text } from '../../../components/text';
import { CategoryCard } from '../../../components/categoryCard';
import { ProductCard } from '../../../components/productCard';
import { useHomePage } from './useHomePage';
import { Button } from '../../../components/button';
import { BannerSection } from './BannerSection';
import { BrandSection } from './BrandSection';
import { PromoBanner } from './PromoBanner';
import { useFavorites } from '../../../context/favoriteContext/useFavorites';

export const HomePage = () => {
  const navigate = useNavigate();
  const { handleFavorites } = useFavorites();
  const {
    categories,
    products,
    handleNextPage,
    handlePrevPage,
    categoryPage,
    homePageCategoryData,
  } = useHomePage();

  return (
    <div className='flex flex-col items-center'>
      <BannerSection />

      <div className='flex flex-col gap-8 bg-categories-bg md:py-16 py-10 w-full'>
        <div className='container flex items-center justify-between'>
          <Text
            text={'Browse By Category'}
            size='text-2xl'
            font={'font-medium'}
            className='leading-8'
          />
          <div className='flex items-center gap-4'>
            <ArrowBackIosIcon
              className={`cursor-pointer ${
                categoryPage === 1 ? 'text-light-gray' : 'text-black'
              }`}
              onClick={handlePrevPage}
            />
            <ArrowForwardIosIcon
              className={`cursor-pointer ${
                categories?.totalPages === categoryPage
                  ? 'text-light-gray'
                  : 'text-black'
              }`}
              onClick={handleNextPage}
            />
          </div>
        </div>
        <div className='grid md:grid-cols-6 grid-cols-2 gap-8 container'>
          {categories.categories &&
            categories.categories.length > 0 &&
            categories.categories.map((category) => (
              <CategoryCard
                img={category.icon}
                text={category.name}
                key={category._id}
                onClick={() => navigate(`/products?category=${category.name}`)}
              />
            ))}
        </div>
      </div>

      <div className='flex flex-col gap-4 md:my-14 my-8 container'>
        <div className='flex flex-col'>
          <Text
            text={'New Arrivals'}
            size='text-2xl md:text-3xl'
            font='font-semibold'
          />
          <div className='flex h-[2px] bg-gradient-to-r from-dark-blue to-transparent md:max-w-[195px] max-w-[155px] rounded-2xl' />
        </div>
        <div className='grid md:grid-cols-4 grid-cols-2 md:gap-4 gap-1 w-full  '>
          {products &&
            products.map((prod) => (
              <ProductCard
                key={prod._id}
                prod={prod}
                handleFavorites={() => handleFavorites(prod)}
              />
            ))}
        </div>
      </div>

      <BrandSection />

      {homePageCategoryData && homePageCategoryData.products.length > 0 && (
        <div className='flex flex-col container gap-8 md:my-14 my-8'>
          <div className='flex items-center justify-between'>
            <div className='flex flex-col'>
              <Text
                text={homePageCategoryData.category.name}
                size='text-xl'
                font='font-medium'
                className='capitalize'
              />
              <div className='flex h-[2px] bg-gradient-to-r from-dark-blue to-transparent max-w-[200px] rounded-2xl' />
            </div>
            <Button
              name={'view all'}
              endIcon={<ArrowRightAltIcon />}
              onClick={() =>
                navigate(
                  `/products?category=${homePageCategoryData.category.name}`
                )
              }
            />
          </div>
          <div className='grid md:grid-cols-4 grid-cols-2 md:gap-4 gap-1 w-full'>
            {homePageCategoryData.products.map((prod) => (
              <ProductCard
                key={prod._id}
                prod={prod}
                handleFavorites={() => handleFavorites(prod)}
              />
            ))}
          </div>
        </div>
      )}

      <PromoBanner
        navigate={() =>
          navigate(`/products?category=${homePageCategoryData.category.name}`)
        }
        description={homePageCategoryData.category.description}
      />
    </div>
  );
};
