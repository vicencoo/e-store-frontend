import { createContext, useEffect, useState } from 'react';
import { axios } from '../../api';

// eslint-disable-next-line react-refresh/only-export-components
export const BannerBrandsContext = createContext();

const BannerBrandProvider = ({ children }) => {
  const [bannerBrands, setBannerBrands] = useState([]);

  const getBannerBrands = async () => {
    try {
      const res = await axios.get('/highlighted-brands');
      if (res.data) setBannerBrands(res.data);
    } catch (err) {
      console.error(err?.message);
    }
  };

  useEffect(() => {
    getBannerBrands();
  }, []);

  return (
    <BannerBrandsContext.Provider value={{ bannerBrands }}>
      {children}
    </BannerBrandsContext.Provider>
  );
};

export default BannerBrandProvider;
