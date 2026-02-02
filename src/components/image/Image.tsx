import { DEFAULT_URL } from '../../utils/index.js';
import { ImageProps } from './types.js';

export const Image = ({ className, src, img, onClick }: ImageProps) => {
  return (
    <>
      {src ? (
        <img
          src={`${DEFAULT_URL}${src}`}
          className={className}
          onClick={onClick}
        />
      ) : (
        <img src={img} className={className} onClick={onClick} />
      )}
    </>
  );
};
