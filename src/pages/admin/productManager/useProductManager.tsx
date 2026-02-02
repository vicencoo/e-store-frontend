import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DEFAULT_PRODUCT_DATA } from '../../../utils';
import { axios } from '../../../api';
import { ProductToSend } from '../../../types';

export const useProductManager = () => {
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState<ProductToSend | null>(
    DEFAULT_PRODUCT_DATA
  );
  const [error, setError] = useState(null);
  const [attributes, setAttributes] = useState([]);
  const navigate = useNavigate();
  const firstLoad = useRef(true);

  const getCategories = async () => {
    try {
      const res = await axios.get('/categories');
      if (res.data) setCategories(res.data.categories);
    } catch (err) {
      console.error('Cannot get categories:', err);
    }
  };

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`/view-product?id=${id}`);
        if (res.data)
          setProduct({
            ...res.data,
            brand:
              typeof res.data.brand === 'object'
                ? res.data.brand._id
                : res.data.brand ?? null,
          });
      } catch (err) {
        console.error('Error getting products', err);
      }
    };
    if (id) {
      getProduct();
    } else {
      setProduct(DEFAULT_PRODUCT_DATA);
    }
  }, [id]);

  useEffect(() => {
    getCategories();
  }, []);

  const selectedCategories = categories.filter((categ) =>
    product.category.some((catId) => catId === categ._id)
  );

  useEffect(() => {
    if (!Array.isArray(product.category)) {
      setProduct((prev) => ({ ...prev, category: [] }));
    }
  }, [product.category]);

  const brands = selectedCategories
    .flatMap((categ) => categ.brands)
    .filter(
      (brand, index, array) =>
        index === array.findIndex((b) => b._id === brand._id)
    )
    .map((brand) => ({
      _id: brand._id,
      brand: brand.brand,
    }));

  const getCategoryAttributes = async (categoryIds) => {
    try {
      if (categoryIds.length === 0) {
        setAttributes([]);
        return;
      }
      const res = await axios.get(
        `/selected-category-attribute?categoryId=${categoryIds.join(',')}`
      );
      if (res.data) setAttributes(res.data);
    } catch (err) {
      console.error('Error getting attributes', err);
    }
  };

  useEffect(() => {
    if (categories.length === 0 || product.category.length === 0) {
      setAttributes([]);
      return;
    }
    const categoryIds = categories
      .filter((categ) => product.category.some((catId) => catId === categ._id))
      .map((categ) => categ._id || categ);
    if (firstLoad.current) {
      getCategoryAttributes(categoryIds);
      firstLoad.current = false;
      return;
    }
    setProduct((prev) => ({
      ...prev,
      brand: null,
      specs: {},
    }));
    setAttributes([]);
    getCategoryAttributes(categoryIds);
  }, [categories, product.category]);

  const handleVariantChange = (id, field, value) => {
    setProduct((prev) => {
      const updatedOptions = prev.options.map((option) => {
        if (option.id === id || option._id === id) {
          return { ...option, [field]: value };
        }
        const updatedVariants = option.variants.map((variant) =>
          variant.id === id || variant._id === id
            ? { ...variant, [field]: value }
            : variant
        );
        return { ...option, variants: updatedVariants };
      });
      return { ...prev, options: updatedOptions };
    });
  };

  const handleSubmitForm = async () => {
    try {
      const formData = new FormData();
      formData.append('title', product.title);
      formData.append('description', product.description);
      formData.append('category', JSON.stringify(product.category));
      formData.append('productImage', product.productImage);
      formData.append('price', product?.price?.toString());
      formData.append('discountPrice', product?.discountPrice?.toString());
      formData.append('amount', product?.amount?.toString());
      formData.append('brand', product?.brand);
      formData.append('specs', JSON.stringify(product.specs));

      const variantsData = product.options.map((option) => {
        return {
          ...option,
          variantImage: undefined,
          variants: option.variants.map((variant) => ({
            ...variant,
            variantImage: undefined,
          })),
        };
      });
      formData.append('options', JSON.stringify(variantsData));
      product.options.forEach((option, index) => {
        if (option.variantImage)
          formData.append(`variantImage_${index}`, option.variantImage);
        option.variants.forEach((variant, idx) => {
          if (variant.variantImage)
            formData.append(
              `variantImage_${index}_${idx}`,
              variant.variantImage
            );
        });
      });
      const url = id ? `edit-product?id=${id}` : '/add-product';
      const res = await axios.post(url, formData);
      if (res.data) {
        navigate('/manage-products');
        setError(null);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };
  return {
    product,
    setProduct,
    categories,
    attributes,
    brands,
    handleSubmitForm,
    handleVariantChange,
    error,
  };
};
