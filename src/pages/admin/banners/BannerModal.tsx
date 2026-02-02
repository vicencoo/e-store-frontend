import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { Checkbox } from '../../../components/checkbox';
import { Button } from '../../../components/button';
import { ImageUploader } from '../../../components/imageUploader';
import { Input } from '../../../components/input';
import { Modal } from '../../../components/modal';
import { Text } from '../../../components/text';

export const BannerModal = ({
  isAddBannerOpen,
  closeModal,
  submitBanner,
  banner,
  setBanner,
  error,
  openModal,
}) => {
  if (!isAddBannerOpen) return null;
  return (
    <Modal isOpen={openModal} onClose={closeModal}>
      {error && (
        <span className='flex text-center'>
          <Text
            text={error}
            size='text-sm'
            font='font-medium'
            className='text-red-500'
          />
        </span>
      )}
      <div className='flex flex-col gap-4'>
        <div className='flex flex-col gap-3'>
          <div className='flex items-center gap-1'>
            <div className='flex-1'>
              <Input
                label={'Brand Title'}
                labelColor='text-middle'
                placeholder={'Write title of your brand ...'}
                value={banner.bannerTitle}
                onChange={(e) => {
                  setBanner({ ...banner, bannerTitle: e.target.value });
                }}
              />
            </div>
            <ImageUploader
              width={'w-16'}
              height={'h-16'}
              image={banner.bannerImage}
              onChange={(id, file) => {
                setBanner({ ...banner, bannerImage: file });
              }}
            />
          </div>

          <Input
            label={'Banner Name'}
            labelColor='text-middle'
            value={banner.bannerName}
            placeholder={'Enter the product name you want to appear'}
            onChange={(e) => {
              setBanner({ ...banner, bannerName: e.target.value });
            }}
          />

          <Input
            label={'Banner Description'}
            labelColor='text-middle'
            value={banner.bannerDescription}
            placeholder={'Enter the description you want to display'}
            multiline
            onChange={(e) => {
              setBanner({ ...banner, bannerDescription: e.target.value });
            }}
          />

          <Input
            label='Navigate URL'
            labelColor='text-middle'
            value={banner.url}
            placeholder={'Enter the url you want to navigate'}
            onChange={(e) => {
              setBanner({ ...banner, url: e.target.value });
            }}
          />
          <div className='flex items-center gap-3'>
            <Text
              text={'Main Banner'}
              font='font-medium'
              className='text-middle'
            />
            <Checkbox
              checked={banner.mainBanner}
              onChange={(e) => {
                setBanner({ ...banner, mainBanner: e.target.checked });
              }}
            />
          </div>
        </div>
        <div className='flex md:flex-row flex-col w-full justify-between gap-3'>
          <Button name={'close'} endIcon={<CloseIcon />} onClick={closeModal} />
          <Button
            name={'save banner'}
            endIcon={<SaveIcon />}
            onClick={submitBanner}
          />
        </div>
      </div>
    </Modal>
  );
};
