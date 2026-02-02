import { useEffect, useState } from 'react';
import { axios } from '../../../api';
import { CategoryResponse, Product } from '../../../types';

export const useHomePage = () => {
  const [categories, setCategories] = useState<CategoryResponse>({
    categories: [],
    totalPages: 0,
    totalCategories: 1,
  });
  const [categoryPage, setCategoryPage] = useState<number>(1);
  const [products, setProducts] = useState<Product[] | null>([]);
  const [homePageCategoryData, setHomePageCategoryData] = useState({
    products: [],
    category: {
      name: '',
      description: '',
    },
  });

  const getProducts = async () => {
    try {
      const res = await axios.get('/products?limit=8');
      setProducts(res.data.products);
    } catch (err) {
      console.error(`Error while fetching products ${err}`);
    }
  };

  const getCategories = async () => {
    try {
      const res = await axios.get(
        `/categories?limit=6&page=${categoryPage}&skipPerPage=1`
      );
      if (res.data) setCategories(res.data);
    } catch (err) {
      console.error('Error when fetching categories', err);
    }
  };

  const getHomePageCategoryProducts = async () => {
    try {
      const res = await axios.get('/show-on-homepage-category');
      if (res.data) setHomePageCategoryData(res.data);
    } catch (err) {
      console.error(err.response.data.message || err.message);
    }
  };

  useEffect(() => {
    getHomePageCategoryProducts();
    getProducts();
  }, []);

  useEffect(() => {
    getCategories();
  }, [categoryPage]);

  const handleNextPage = () => {
    if (categories.totalPages === categoryPage) return;
    setCategoryPage((prev) => prev + 1);
  };
  const handlePrevPage = () => {
    if (categoryPage === 1) return;
    setCategoryPage((prev) => prev - 1);
  };

  return {
    categories,
    products,
    handleNextPage,
    handlePrevPage,
    categoryPage,
    homePageCategoryData,
  };
};
