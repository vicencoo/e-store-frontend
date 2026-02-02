import { ChangeEvent, useEffect, useState } from 'react';
import { DEFAUTL_ATTRIBUTES_DATA } from '../../../utils';
import { axios } from '../../../api';
import { AttributesResponse } from './types';
import { Attribute } from '../../../types';

export const useAttributesManager = () => {
  const [data, setData] = useState<AttributesResponse | null>(null);
  const [attribute, setAttribute] = useState<Attribute | null>(
    DEFAUTL_ATTRIBUTES_DATA
  );
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [newValue, setNewValue] = useState<string>('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const LIMIT_PER_PAGE = 5;

  const handlePageChange = (event: ChangeEvent<unknown>, page: number) => {
    setPageNumber(page);
  };

  const handleOpenModal = () => setOpenModal(true);

  const handleCloseModal = () => {
    setOpenModal(false);
    setAttribute(DEFAUTL_ATTRIBUTES_DATA);
    setNewValue('');
    setError(null);
  };

  const getAttributes = async () => {
    try {
      const res = await axios.get(
        `/attributes?limit=${LIMIT_PER_PAGE}&page=${pageNumber}`
      );
      if (res.data) setData(res.data);
    } catch (err) {
      console.error('Error getting attributes', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAttributes();
  }, [pageNumber]);

  const handleChange = (name: string, value: string) => {
    setAttribute((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddValue = () => {
    if (!newValue.trim()) return;

    const newVal = newValue.trim().toLowerCase();

    const alreadyExists = attribute.values.some((v) => {
      const val = typeof v === 'string' ? v : v.value;
      return val.trim().toLowerCase() === newVal;
    });
    if (alreadyExists) {
      alert('This value is already added');
      setNewValue('');
      return;
    }

    setAttribute((prev) => ({
      ...prev,
      values: [...prev.values, newValue.trim()],
    }));
    setNewValue('');
  };

  const handleRemoveValue = (value: string) => {
    setAttribute((prev) => ({
      ...prev,
      values: prev.values.filter((val) => val !== value),
    }));
  };

  const deleteAttribute = async (id: string) => {
    try {
      const confirm = window.confirm('Do you want to delete this attribute?');
      if (confirm) {
        await axios.delete(`/delete-attribute/${id}`);
        setPageNumber(1);
        getAttributes();
      } else return;
    } catch (err) {
      console.error('Error deleting attribute', err);
    }
  };

  const handleEditAttribute = (selectedAttr: Partial<Attribute>) => {
    setAttribute({
      name: selectedAttr.name || '',
      label: selectedAttr.label || '',
      attributeIcon: selectedAttr.attributeIcon || null,
      values: selectedAttr.values || [],
      _id: selectedAttr._id,
    });
    handleOpenModal();
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('name', attribute.name);
      formData.append('label', attribute.label);
      formData.append('attributeIcon', attribute.attributeIcon);
      formData.append('values', JSON.stringify(attribute.values));
      if (!attribute.name && !attribute.label) {
        return setError('Name and label are required');
      }

      const url = attribute._id
        ? `/edit-attribute?attributeId=${attribute._id}`
        : '/add-attribute';
      const res = await axios.post(url, formData);
      if (res.data) {
        handleCloseModal();
        getAttributes();
        setError(null);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };

  return {
    handleOpenModal,
    handleCloseModal,
    openModal,
    handleSave,
    attribute,
    handleChange,
    handleAddValue,
    setNewValue,
    newValue,
    handleRemoveValue,
    data,
    handleEditAttribute,
    deleteAttribute,
    error,
    isLoading,
    handlePageChange,
    pageNumber,
  };
};
