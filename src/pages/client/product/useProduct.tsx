import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { axios } from '../../../api';
import { Option, Product, Variant } from '../../../types';

export const useProduct = () => {
  const [product, setProduct] = useState<Product>({});
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<Option>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { id } = useParams();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`/view-product?id=${id}`);
        const data = res.data;
        setProduct(data);

        if (data.options?.length > 0) {
          const firstOption = data.options[0];
          setSelectedOption(firstOption);

          if (firstOption.variants?.length > 0) {
            const firstVariant = firstOption.variants[0];
            setSelectedVariant(firstVariant);
          }
        }
      } catch (err) {
        console.error('Failed to get product', err);
      } finally {
        setIsLoading(false);
      }
    };
    getProduct();
  }, [id]);

  useEffect(() => {
    if (!selectedOption) return;
    const firstVariant = selectedOption.variants?.[0];
    setSelectedVariant(firstVariant || null);
  }, [selectedOption]);

  return {
    product,
    selectedOption,
    setSelectedOption,
    selectedVariant,
    setSelectedVariant,
    isModalOpen,
    setIsModalOpen,
    isLoading,
  };
};
