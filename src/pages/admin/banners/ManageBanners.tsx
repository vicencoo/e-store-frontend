import { useManageBanners } from './useManageBanners';
import { ManagementCard } from '../../../components/managementCard';
import { BannerModal } from './BannerModal';
import { DataTable } from '../../../components/dataTable';
import { EmptyState } from '../../../components/emptyState';
import { Spinner } from '../../../components/spinner';
import { BANNER_COLUMNS } from '../../../utils/table';

export const ManageBanners = () => {
  const {
    isAddBannerOpen,
    openModal,
    closeModal,
    banners,
    handleDelete,
    handleEditBanner,
    isLoading,
    banner,
    error,
    setBanner,
    submitBanner,
  } = useManageBanners();

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Spinner />
      </div>
    );
  }

  const getImageUrl = (banner) => {
    return banner.bannerImage;
  };

  return (
    <div className='flex flex-col gap-10 min-h-screen container my-10'>
      <ManagementCard
        name={'Manage Banners'}
        text={`You can add only 5 banners but only 1 can be the main banner.
        There should be always one main banner.`}
        buttonName={'add banner'}
        onClick={openModal}
      />

      {banners && banners.length > 0 ? (
        <DataTable
          data={banners}
          columns={BANNER_COLUMNS}
          onEdit={handleEditBanner}
          onDelete={handleDelete}
          getImageUrl={getImageUrl}
          layout='banners'
        />
      ) : (
        <EmptyState imgClasses={'md:w-1/5 w-1/2'} text={'No banners found!'} />
      )}

      {isAddBannerOpen && (
        <BannerModal
          isAddBannerOpen={isAddBannerOpen}
          closeModal={closeModal}
          submitBanner={submitBanner}
          banner={banner}
          error={error}
          openModal={openModal}
          setBanner={setBanner}
        />
      )}
    </div>
  );
};
