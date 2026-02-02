import { useNavigate, useParams } from 'react-router-dom';
import { axios } from '../../../api';
import { DEFAULT_CATEGORY } from '../../../utils';
import { useEffect, useState } from 'react';
import { Attribute, Brand, Category } from '../../../types';

export const useCategoryManager = () => {
  const [category, setCategory] = useState<Category | null>(DEFAULT_CATEGORY);
  const [brands, setBrands] = useState<Brand[] | null>(null);
  const [attributes, setAttributes] = useState<Attribute[] | null>(null);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const getBrands = async () => {
    try {
      const res = await axios.get('/brands');
      setBrands(res.data.brands);
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };

  const getAttributes = async () => {
    try {
      const res = await axios.get('/attributes');
      if (res.data) setAttributes(res.data.attributes);
    } catch (err) {
      console.error('Error getting attributes', err);
    }
  };

  useEffect(() => {
    getBrands();
    getAttributes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', category.name);
      formData.append('description', category.description);
      if (category.icon) formData.append('icon', category.icon);
      formData.append('brands', JSON.stringify(category.brands));
      formData.append('attributes', JSON.stringify(category.attributes));
      formData.append(
        'showOnHomepage',
        JSON.stringify(category.showOnHomepage)
      );

      const url = id ? `/edit-category?id=${id}` : '/add-category';
      await axios.post(url, formData);
      navigate('/manage-categories');
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };

  useEffect(() => {
    const getCategory = async () => {
      try {
        const res = await axios.get(`/category/${id}`);
        setCategory(res.data);
      } catch (err) {
        setError(err?.response?.data?.message || err?.message);
      }
    };
    if (id) {
      getCategory();
    }
  }, [id]);

  return {
    handleSubmit,
    category,
    setCategory,
    brands,
    attributes,
    error,
  };
};
