import { useManageBrands } from './useManageBrands';
import { ManagementCard } from '../../../components/managementCard';
import { Pagination } from '../../../components/pagination';
import { BrandsModal } from './BrandsModal';
import { DataTable } from '../../../components/dataTable';
import { EmptyState } from '../../../components/emptyState';
import { Text } from '../../../components/text';
import { Spinner } from '../../../components/spinner';
import { BRAND_COLUMNS } from '../../../utils/table';
import { Brand } from '../../../types';

export const ManageBrands = () => {
  const {
    data,
    loading,
    isModalOpen,
    openModal,
    closeModal,
    submitBrand,
    error,
    setBrand,
    brand,
    pageNumber,
    handleEditBrand,
    handleDeleteBrand,
    handlePageChange,
  } = useManageBrands();

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Spinner />
      </div>
    );
  }
  const getImageUrl = (brand) => {
    return brand.brandImage;
  };

  return (
    <>
      <div className='flex flex-col gap-4 my-10 container'>
        <ManagementCard
          name={'Brands Management'}
          totalItems={`${data.data.totalBrands} total brands`}
          text={`You can display only 4 brands in home page.`}
          buttonName={'Add Brand'}
          onClick={openModal}
        />

        <div className='flex justify-center'>
          <Text
            text={
              'Note: You must select 4 brands to display brands banners in home page. If you select less than 4 they will not be displayed.'
            }
            size='md:text-sm text-xs'
            font='font-medium'
            className='text-red-400 bg-red-100 px-5 py-1 rounded-md'
          />
        </div>

        {data.brands && data.brands.length > 0 ? (
          <div className='flex flex-col'>
            <DataTable
              data={data.brands}
              columns={BRAND_COLUMNS}
              getImageUrl={getImageUrl}
              // onEdit={handleEditBrand}s
              onEdit={(item) => handleEditBrand(item as Brand)}
              onDelete={handleDeleteBrand}
              layout='brands'
            />
            <div className='flex justify-center'>
              <Pagination
                pages={data?.data?.totalPages}
                onChange={handlePageChange}
                page={pageNumber}
              />
            </div>
          </div>
        ) : (
          <EmptyState imgClasses={'md:w-1/5 w-1/2'} text={'No brands found!'} />
        )}
      </div>
      {isModalOpen && (
        <BrandsModal
          brand={brand}
          closeModal={closeModal}
          error={error}
          isModalOpen={isModalOpen}
          openModal={openModal}
          setBrand={setBrand}
          submitBrand={submitBrand}
        />
      )}
    </>
  );
};
