import { useEffect, useState } from 'react';
import { axios } from '../../../../api';

export const useRelatedProducts = (productId, brand, category) => {
  const [products, setProducts] = useState([]);

  const getRelatedProds = async () => {
    try {
      const res = await axios.get(
        `/related-products?productId=${productId}&brand=${brand?._id}&category=${category}&limit=4`
      );
      if (res.data) setProducts(res.data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getRelatedProds();
  }, [brand, productId, category]);

  return { products };
};
