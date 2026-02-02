import { FormEvent, useEffect, useState } from 'react';
import { DEFAULT_BANNER_DATA } from '../../../utils';
import { axios } from '../../../api';
import { Banner } from '../../../types';

export const useManageBanners = () => {
  const [banners, setBanners] = useState<Banner[] | null>(null);
  const [banner, setBanner] = useState<Banner | null>(DEFAULT_BANNER_DATA);
  const [isAddBannerOpen, setIsAddBannerOpen] = useState<boolean>(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const openModal = () => {
    setIsAddBannerOpen(true);
  };

  const closeModal = () => {
    setIsAddBannerOpen(false);
    setBanner(DEFAULT_BANNER_DATA);
    setError(null);
  };

  const getBanners = async () => {
    try {
      const res = await axios.get('/banners');
      if (res.data) setBanners(res.data);
    } catch (err) {
      console.error('Error getting brands', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getBanners();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const confirm = window.confirm('Do you want to delete this banner?');
      if (confirm) await axios.delete(`/delete-banner/${id}`);
      await getBanners();
    } catch (err) {
      console.error('Erro deleting banner', err);
    }
  };

  const handleEditBanner = (selectedBanner: Partial<Banner>) => {
    setBanner({
      bannerTitle: selectedBanner.bannerTitle || '',
      bannerName: selectedBanner.bannerName || '',
      bannerDescription: selectedBanner.bannerDescription || '',
      url: selectedBanner.url || '',
      bannerImage: selectedBanner.bannerImage || null,
      mainBanner: selectedBanner.mainBanner || false,
      _id: selectedBanner._id,
    });
    openModal();
  };

  const submitBanner = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('bannerTitle', banner.bannerTitle);
      formData.append('bannerName', banner.bannerName);
      formData.append('bannerDescription', banner.bannerDescription);
      formData.append('url', banner.url);
      formData.append('bannerImage', banner.bannerImage);
      formData.append('mainBanner', banner.mainBanner.toString());

      const url = banner._id ? `/edit-banner/${banner._id}` : '/add-banner';
      const res = await axios.post(url, formData);
      if (!res.data) {
        return console.error('Banner not added');
      }
      await getBanners();
      closeModal();
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };
  return {
    isAddBannerOpen,
    banner,
    setBanner,
    submitBanner,
    openModal,
    closeModal,
    banners,
    handleDelete,
    handleEditBanner,
    error,
    isLoading,
  };
};
