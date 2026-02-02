import { useNavigate } from 'react-router-dom';
import { useCategories } from './useCategories';
import { DataTable } from '../../../components/dataTable';
import { Text } from '../../../components/text';
import { ManagementCard } from '../../../components/managementCard';
import { Pagination } from '../../../components/pagination';
import { EmptyState } from '../../../components/emptyState';
import { Spinner } from '../../../components/spinner';
import { CATEGORY_COLUMNS } from '../../../utils/table';

export const Categories = () => {
  const navigate = useNavigate();
  const {
    data,
    handleDeleteCategory,
    loading,
    handleEdit,
    categoryPage,
    handlePageChange,
  } = useCategories();

  const getImageUrl = (category) => {
    return category.icon;
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Spinner />
      </div>
    );
  }

  return (
    <div className='flex flex-col w-full min-h-screen gap-3'>
      <div className='container mt-10'>
        <ManagementCard
          name={'Manage Categories'}
          totalItems={`${data?.totalCategories} total categories`}
          text={'Here you can edit , delete or add a category'}
          buttonName={'add new category'}
          onClick={() => navigate('/add-category')}
        />
      </div>
      <div className='flex justify-center'>
        <Text
          text={
            'Note: Make sure any required brands or attributes are created first. When you delete a category , the category will be removed from the products that is is used.'
          }
          size='md:text-sm text-xs'
          font='font-medium'
          className='flex px-3 py-1 rounded-md text-red-400 bg-red-100'
        />
      </div>
      {data.categories && data.categories.length > 0 ? (
        <div className='flex flex-col mb-5'>
          <DataTable
            data={data.categories}
            columns={CATEGORY_COLUMNS}
            onEdit={handleEdit}
            onDelete={handleDeleteCategory}
            getImageUrl={getImageUrl}
            layout='categories'
          />
          <div className='flex gap-5 justify-center'>
            <Pagination
              pages={data.totalPages}
              page={categoryPage}
              onChange={handlePageChange}
            />
          </div>
        </div>
      ) : (
        <EmptyState
          imgClasses={'md:w-1/5 w-1/2'}
          text={'No categories found.'}
          height={'h-screen'}
        />
      )}
    </div>
  );
};
