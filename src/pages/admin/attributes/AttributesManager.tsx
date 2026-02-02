import { Text } from '../../../components/text';
import { useAttributesManager } from './useAttributesManager';
import { AtributesModal } from './AttributesModal';
import { ManagementCard } from '../../../components/managementCard';
import { DataTable } from '../../../components/dataTable';
import { Pagination } from '../../../components/pagination';
import { EmptyState } from '../../../components/emptyState';
import { Spinner } from '../../../components/spinner';
import { ATTRIBUTE_COLUMNS } from '../../../utils/table';

export const AttributesManager = () => {
  const {
    handleCloseModal,
    handleOpenModal,
    openModal,
    handleSave,
    attribute,
    handleChange,
    handleAddValue,
    setNewValue,
    newValue,
    handleRemoveValue,
    handleEditAttribute,
    deleteAttribute,
    error,
    isLoading,
    data,
    pageNumber,
    handlePageChange,
  } = useAttributesManager();

  const getImageUrl = (attribute) => {
    return attribute.attributeIcon;
  };

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Spinner />
      </div>
    );
  }

  return (
    <div className='flex flex-col container my-10 gap-3'>
      <ManagementCard
        name={'Manage Attributes'}
        totalItems={`${data?.data?.totalItems} total attributes`}
        text={'Here you can add, edit or delete attributes'}
        buttonName={'add attribute'}
        onClick={handleOpenModal}
      />

      <div className='flex justify-center'>
        <Text
          text={
            'Note: Create separate attributes for each category to keep your catalog organized.'
          }
          size='md:text-sm text-xs'
          font='font-medium'
          className='text-red-400 bg-red-100 px-5 py-1 rounded-md'
        />
      </div>

      {openModal && (
        <AtributesModal
          error={error}
          attribute={attribute}
          handleAddValue={handleAddValue}
          handleChange={handleChange}
          handleCloseModal={handleCloseModal}
          handleRemoveValue={handleRemoveValue}
          handleSave={handleSave}
          newValue={newValue}
          setNewValue={setNewValue}
          handleOpenModal={handleOpenModal}
        />
      )}
      {data.attributes && data.attributes.length > 0 ? (
        <div>
          <DataTable
            data={data.attributes}
            columns={ATTRIBUTE_COLUMNS}
            onEdit={handleEditAttribute}
            onDelete={deleteAttribute}
            getImageUrl={getImageUrl}
            layout='attributes'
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
        <EmptyState
          imgClasses={'md:w-1/5 w-1/2'}
          text={'No attributes found!'}
        />
      )}
    </div>
  );
};
