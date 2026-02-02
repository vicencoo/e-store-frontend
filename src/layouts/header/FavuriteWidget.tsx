import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material/styles';
import Badge, { badgeClasses } from '@mui/material/Badge';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useState } from 'react';
import { DataTable } from '../../components/dataTable/DataTable';
import { Pagination } from '../../components/pagination/Pagination';
import { Modal } from '../../components/modal/Modal';
import { useFavorites } from '../../context/favoriteContext/useFavorites';
import { EmptyState } from '../../components/emptyState/EmptyState';
import { FAV_WIDGET_COLUMNS } from '../../utils/table';

const FavBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -2px;
  }
`;

export const FavouriteWidget = () => {
  const {
    favData,
    handlePageChange,
    handleFavorites,
    setPageNumber,
    pageNumber,
  } = useFavorites();

  const [isOpen, setIsOpen] = useState(false);

  const handleOpenModal = () => setIsOpen(true);

  const closeModal = () => {
    setPageNumber(1);
    setIsOpen(false);
  };

  const imageUrl = (product) => {
    return product.productImage || product.options?.[0]?.variantImage;
  };
  return (
    <div>
      <IconButton onClick={() => handleOpenModal()}>
        <FavoriteBorderIcon fontSize='medium' className='text-black' />
        <FavBadge
          badgeContent={favData.count}
          color='secondary'
          overlap='circular'
        />
      </IconButton>
      {isOpen && (
        <Modal
          isOpen={isOpen}
          onClose={closeModal}
          closeIcon
          width=' w-11/12 md:w-3/4 lg:w-2/3'
          height=' md:min-h-[70vh]
          md:max-h-[80vh] max-h-96'
        >
          {favData.favorites && favData.favorites.length > 0 ? (
            <div className='flex flex-col md:min-h-[70vh] max-h-96 justify-between'>
              <DataTable
                data={favData.favorites}
                columns={FAV_WIDGET_COLUMNS}
                getImageUrl={imageUrl}
                layout='categories'
                isFavorite
                cursor
                removeFavorite={handleFavorites}
                onclick={closeModal}
              />
              <div className='flex justify-center'>
                <Pagination
                  pages={favData.totalPages}
                  onChange={handlePageChange}
                  page={pageNumber}
                />
              </div>
            </div>
          ) : (
            <EmptyState
              text={'No products added to favorites yet.'}
              imgClasses={'w-1/4'}
            />
          )}
        </Modal>
      )}
    </div>
  );
};
