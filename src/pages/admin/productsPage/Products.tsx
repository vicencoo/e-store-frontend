import { useNavigate } from 'react-router-dom';
import { DataTable } from '../../../components/dataTable';
import { useProducts } from './useProducts';
import { ManagementCard } from '../../../components/managementCard';
import { Pagination } from '../../../components/pagination';
import { EmptyState } from '../../../components/emptyState';
import { Spinner } from '../../../components/spinner';
import { PRODUCT_COLUMNS } from '../../../utils/table';

export const Products = () => {
  const navigate = useNavigate();
  const {
    data,
    handleDelete,
    loading,
    handleEdit,
    handlePageChange,
    pageNumber,
  } = useProducts();

  const getImageUrl = (product) => {
    return product.productImage || product.options?.[0]?.variantImage;
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Spinner />
      </div>
    );
  }

  return (
    <div className='flex flex-col w-full min-h-screen mb-10'>
      <div className='flex container mt-10'>
        <ManagementCard
          name={`Manage products`}
          totalItems={`${data?.pagination?.totalProducts} total products`}
          text={'Here you can edit , delete or add a product'}
          buttonName={'add new product'}
          onClick={() => navigate('/add-product')}
        />
      </div>
      {data.products && data.products.length > 0 ? (
        <div className='flex flex-col items-center'>
          <DataTable
            data={data.products}
            columns={PRODUCT_COLUMNS}
            onEdit={handleEdit}
            onDelete={handleDelete}
            getImageUrl={getImageUrl}
            layout='products'
          />
          <Pagination
            pages={data?.pagination.totalPages}
            onChange={handlePageChange}
            page={pageNumber}
          />
        </div>
      ) : (
        <EmptyState
          imgClasses={'md:w-1/5 w-1/2'}
          text={'No products found'}
          height={'h-screen'}
        />
      )}
    </div>
  );
};
