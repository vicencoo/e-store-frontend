import { useContext } from 'react';
import { BannerBrandsContext } from './BannerBrandProvider';

export const useBannerBrands = () => {
  const contect = useContext(BannerBrandsContext);
  if (!contect) {
    throw new Error('useFavorites must be used within an CartProvider!');
  }
  return contect;
};
