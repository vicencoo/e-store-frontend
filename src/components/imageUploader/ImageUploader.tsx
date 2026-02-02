import { useRef, useState, useEffect } from 'react';
import { Icon } from '../icon/Icon';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import { ImageUploaderProps } from './types';

export const ImageUploader = ({
  name,
  image,
  onChange,
  width,
  height,
  param,
  object = 'contain',
  rounded = 'rounded-lg',
}: ImageUploaderProps) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    setPreview(image || null);
  }, [image]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);

      if (onChange) {
        onChange(param, file);
      }
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div
      onClick={handleClick}
      className={` ${
        !preview && 'border-2 border-dashed border-gray'
      } flex p-1 ${rounded} ${width} ${height} items-center justify-center cursor-pointer overflow-hidden`}
    >
      <input
        name={name}
        type='file'
        accept='image/*'
        ref={fileInputRef}
        onChange={handleImageChange}
        className='hidden'
      />
      {preview ? (
        <Icon
          img={preview}
          className={`w-full h-full object-${object} ${rounded}`}
        />
      ) : (
        <div className='flex flex-col items-center'>
          <Icon icon={<FileUploadIcon />} size='lg' />
        </div>
      )}
    </div>
  );
};
