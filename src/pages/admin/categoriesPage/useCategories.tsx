import { ChangeEvent, Provider, useEffect, useState } from 'react';
import { axios } from '../../../api';
import { useNavigate } from 'react-router-dom';
import { Category, CategoryResponse } from '../../../types';

export const useCategories = () => {
  const [data, setData] = useState<CategoryResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [categoryPage, setCategoryPage] = useState<number>(1);
  const navigate = useNavigate();

  const handlePageChange = (event: ChangeEvent<unknown>, page: number) => {
    setCategoryPage(page);
  };

  const getCategories = async () => {
    try {
      const res = await axios.get(
        `/categories?limit=5&page=${categoryPage}&skipPerPage=5`
      );
      if (res.data) setData(res.data);
    } catch (err) {
      console.error('Error while fetching categories.', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, [categoryPage]);

  const handleDeleteCategory = async (id: string) => {
    try {
      const confirmed = window.confirm(
        'This category will no longer be available and will be removed from any products using it.Are you sure you want to delete it?'
      );
      if (confirmed) {
        await axios.delete(`/category/${id}`);
        setCategoryPage(1);
        await getCategories();
      }
    } catch (err) {
      console.error(
        'Error while deleting the category you want to delete.',
        err
      );
    }
  };

  const handleEdit = (category: Provider<Category>) => {
    navigate(`/manage-categories/edit-category/${category}`);
  };

  return {
    data,
    handleDeleteCategory,
    loading,
    handleEdit,
    categoryPage,
    handlePageChange,
  };
};
