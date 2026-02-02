import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import { ImageUploader } from '../../../components/imageUploader';
import { Modal } from '../../../components/modal';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { Input } from '../../../components/input';

export const AtributesModal = ({
  handleChange,
  newValue,
  setNewValue,
  handleAddValue,
  attribute,
  handleRemoveValue,
  handleCloseModal,
  handleSave,
  handleOpenModal,
  error,
}) => {
  return (
    <Modal
      onClose={handleCloseModal}
      isOpen={handleOpenModal}
      height='h-full max-h-96'
    >
      <div className='flex flex-col gap-5'>
        {error && (
          <span className='flex justify-center'>
            <Text
              text={error}
              size='text-sm'
              font='font-medium'
              className='text-red-500'
            />
          </span>
        )}
        <div className='flex items-center gap-1'>
          <div className='flex-1'>
            <Input
              label={'Attribute Name'}
              labelColor='text-middle'
              placeholder={'e.g. screenSize'}
              value={attribute.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>
          <ImageUploader
            width={'w-16'}
            height={'h-16'}
            image={attribute.attributeIcon}
            onChange={(_, file) => handleChange('attributeIcon', file)}
          />
        </div>

        <Input
          label={'Attribute Label'}
          labelColor='text-middle'
          placeholder={'e.g. Screen Size'}
          value={attribute.label}
          onChange={(e) => handleChange('label', e.target.value)}
        />
        <div>
          <Text
            text={'Attribute Values'}
            size='text-sm'
            font='font-medium'
            className='text-middle'
          />
          <div className='flex items-center gap-1'>
            <div className='flex-1'>
              <Input
                placeholder={'Create attribute values'}
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
              />
            </div>
            <div
              className='flex w-9 h-9 bg-blue-50 rounded-xl items-center justify-center hover:bg-blue-200 transition-all duration-300 cursor-pointer'
              onClick={handleAddValue}
            >
              <AddIcon className='text-blue-600' />
            </div>
          </div>
          {attribute.values.length > 0 && (
            <div className='flex flex-wrap gap-3 my-3'>
              {attribute.values.map((valObj, index) => (
                <span
                  key={index}
                  className='bg-blue-50 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-lg flex items-end gap-2 transition-all duration-300'
                >
                  {valObj.value || valObj}
                  <CloseIcon
                    fontSize='small'
                    className='w-2 h-2 cursor-pointer'
                    onClick={() => handleRemoveValue(valObj)}
                  />
                </span>
              ))}
            </div>
          )}
        </div>

        <div className='flex gap-10 justify-center'>
          <Button
            name={'close'}
            endIcon={<CloseIcon />}
            onClick={handleCloseModal}
          />
          <Button name={'save attribute'} onClick={handleSave} />
        </div>
      </div>
    </Modal>
  );
};
