import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import { Button } from '../../../components/button';
import { Checkbox } from '../../../components/checkbox';
import { ImageUploader } from '../../../components/imageUploader';
import { Input } from '../../../components/input';
import { Modal } from '../../../components/modal';
import { Text } from '../../../components/text';

export const BrandsModal = ({
  isModalOpen,
  openModal,
  closeModal,
  error,
  brand,
  setBrand,
  submitBrand,
}) => {
  if (!isModalOpen) return null;
  return (
    <Modal isOpen={openModal} onClose={closeModal}>
      <form className='flex flex-col gap-3'>
        {error && (
          <span className='flex justify-center'>
            <Text
              text={error}
              size='text-sm'
              font='font-medium'
              className='text-red-600'
            />
          </span>
        )}
        <div className='flex items-center gap-3'>
          <div className='flex-1'>
            <Input
              label={'Brand Name'}
              labelColor='text-middle'
              placeholder={'Write brand name...'}
              value={brand.brand}
              onChange={(e) => setBrand({ ...brand, brand: e.target.value })}
            />
          </div>
          <ImageUploader
            width={'w-16'}
            height={'h-16'}
            image={brand.brandImage}
            onChange={(id, file) => {
              setBrand({ ...brand, brandImage: file });
            }}
          />
        </div>

        <Input
          label={'Brand Description'}
          labelColor='text-middle'
          multiline
          placeholder={'Write brand description...'}
          value={brand.description}
          onChange={(e) => setBrand({ ...brand, description: e.target.value })}
        />

        <Input
          label={'URL'}
          labelColor='text-middle'
          placeholder={'The url you want to navigate...'}
          value={brand.url}
          onChange={(e) => setBrand({ ...brand, url: e.target.value })}
        />

        <div className='flex gap-2 items-center'>
          <Text text={'Show On Home Page'} size='text-sm' font='font-medium' />
          <Checkbox
            size='small'
            checked={brand.showOnHomepage}
            onChange={(e) =>
              setBrand({ ...brand, showOnHomepage: e.target.checked })
            }
          />
        </div>

        <div className='flex px-5 gap-5'>
          <Button
            name={'cancel'}
            icon={<CloseIcon />}
            fullWidth
            onClick={closeModal}
          />
          <Button
            name={'save'}
            endIcon={<AddIcon />}
            type={'submit'}
            fullWidth
            onClick={submitBrand}
          />
        </div>
      </form>
    </Modal>
  );
};
