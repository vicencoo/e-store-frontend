import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { axios } from '../../../api';
import { DEFAULT_BRAND_DATA } from '../../../utils';
import { Brand } from '../../../types';
import { BrandResponse } from './types';

export const useManageBrands = () => {
  const [brand, setBrand] = useState<Brand | null>(DEFAULT_BRAND_DATA);
  const [data, setData] = useState<BrandResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [error, setError] = useState(null);

  const handlePageChange = (event: ChangeEvent<unknown>, page: number) => {
    setPageNumber(page);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setBrand(DEFAULT_BRAND_DATA);
    setError(null);
  };

  const getBrands = async () => {
    try {
      const res = await axios.get(`/brands?limit=5&page=${pageNumber}`);
      if (res.data) setData(res.data);
    } catch (err) {
      console.error('Error while getting brands', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBrands();
  }, [pageNumber]);

  const handleDeleteBrand = async (id: string) => {
    try {
      const confirm = window.confirm(
        'Are you sure you want to delete this brand?'
      );
      if (confirm) {
        await axios.delete(`/delete-brand/${id}`);
        setPageNumber(1);
        await getBrands();
      }
    } catch (err) {
      console.error('Error while deleting brand', err);
    }
  };

  const handleEditBrand = (selectedBrand: Partial<Brand>) => {
    setBrand({
      brand: selectedBrand.brand || '',
      description: selectedBrand.description || '',
      brandImage: selectedBrand.brandImage || null,
      showOnHomepage: selectedBrand.showOnHomepage || false,
      url: selectedBrand.url || '',
      _id: selectedBrand._id,
    });
    openModal();
  };

  const submitBrand = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('brand', brand.brand);
      formData.append('brandImage', brand.brandImage);
      formData.append('description', brand.description);
      formData.append('showOnHomepage', brand.showOnHomepage.toString());
      formData.append('url', brand.url);
      const url = brand._id ? `/edit-brand?id=${brand._id}` : '/add-brand';
      await axios.post(url, formData);
      closeModal();
      await getBrands();
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };

  return {
    data,
    handleDeleteBrand,
    loading,
    submitBrand,
    isModalOpen,
    openModal,
    closeModal,
    error,
    setBrand,
    brand,
    pageNumber,
    handleEditBrand,
    handlePageChange,
  };
};
