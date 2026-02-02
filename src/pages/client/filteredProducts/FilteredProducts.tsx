import { ProductCard } from '../../../components/productCard';
import { Text } from '../../../components/text';
import { useFilterProducts } from './useFilterProducts';
import { Pagination } from '../../../components/pagination';
import { ProductCardSkeleton } from '../../../components/productCardSkeleton';
import { Filters } from './Filters';
import { FilterSkeleton } from './FilterSkeleton';
import { Selector } from '../../../components/selector';
import { SORT_OPTIONS } from '../../../utils/index';
import { useFavorites } from '../../../context/favoriteContext/useFavorites';
import { EmptyState } from '../../../components/emptyState';

export const FilteredProducts = () => {
  const {
    products,
    pageNumber,
    isLoading,
    handlePageChange,
    openFilters,
    searchParams,
    handleOpenFilter,
    addSearchParams,
    priceRange,
    handleChangeSlider,
    filters,
    selectedSort,
    handleChangeSortValue,
    isLoadingFilters,
  } = useFilterProducts();
  const { handleFavorites } = useFavorites();

  const value = selectedSort?.value || '';

  const brands = Array.from(
    new Map(
      filters.data.brands
        ?.flatMap((item) => item.brands)
        .map((brand) => [brand._id, brand])
    ).values()
  );

  return (
    <div className='container md:grid md:grid-cols-4 flex flex-col gap-8 mt-6 mb-14'>
      {isLoadingFilters ? (
        <FilterSkeleton />
      ) : (
        <div className='col-span-1 flex flex-col gap-6'>
          <Filters
            brands={brands}
            addSearchParams={addSearchParams}
            searchParams={searchParams}
            filters={filters}
            handleOpenFilter={handleOpenFilter}
            openFilters={openFilters}
            priceRange={priceRange}
            handleChangeSlider={handleChangeSlider}
          />
        </div>
      )}

      <div className='col-span-3 flex flex-col gap-6'>
        <div className='flex items-center justify-between'>
          <div className='flex-1'>
            <Text className='text-grey-text-2' font='font-medium'>
              Selected Products:
              <span className='text-black text-xl pl-1'>
                {products?.pagination?.totalProducts}
              </span>
            </Text>
          </div>
          <div className='flex md:w-1/3 w-1/2'>
            <Selector
              label={'Sort Products'}
              options={SORT_OPTIONS}
              value={value}
              onChange={(e) => handleChangeSortValue(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className='grid md:grid-cols-3 grid-cols-2 gap-4 w-full'>
            {Array.from({ length: 3 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : products?.products && products?.products?.length > 0 ? (
          <div className='flex flex-col items-center gap-4'>
            <div className='grid md:grid-cols-3 grid-cols-2  md:gap-4 gap-1 w-full'>
              {products.products.map((prod) => {
                return (
                  <ProductCard
                    key={prod._id}
                    prod={prod}
                    handleFavorites={() => handleFavorites(prod)}
                  />
                );
              })}
            </div>
            <Pagination
              pages={products?.pagination?.totalPages}
              onChange={handlePageChange}
              page={pageNumber}
            />
          </div>
        ) : (
          <EmptyState
            imgClasses={'md:w-1/4 w-1/2'}
            text={'No products found!'}
          />
        )}
      </div>
    </div>
  );
};
