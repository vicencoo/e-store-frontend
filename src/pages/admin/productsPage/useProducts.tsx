import { ChangeEvent, useEffect, useState } from 'react';
import { axios } from '../../../api';
import { useNavigate } from 'react-router-dom';
import { ProductResponse } from '../../../types';

export const useProducts = () => {
  const [data, setData] = useState<ProductResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const navigate = useNavigate();

  const handlePageChange = (event: ChangeEvent<unknown>, page: number) => {
    setPageNumber(page);
  };

  const getProducts = async () => {
    try {
      const res = await axios.get(`/products?limit=5&page=${pageNumber}`);
      if (res.data) setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, [pageNumber]);

  const handleDelete = async (id) => {
    try {
      const confirmed = window.confirm('Do you want to delete this product?');
      if (confirmed) {
        await axios.delete(`/${id}`);
        await getProducts();
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const handleEdit = (productId) => {
    navigate(`/manage-products/edit-product/${productId}`);
  };

  return {
    data,
    handleEdit,
    handleDelete,
    loading,
    pageNumber,
    handlePageChange,
  };
};
