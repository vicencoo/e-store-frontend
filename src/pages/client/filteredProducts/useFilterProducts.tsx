import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { axios } from '../../../api';
import { SORT_OPTIONS } from '../../../utils/index';
import { ProductResponse } from '../../../types';

export const useFilterProducts = () => {
  const [products, setProducts] = useState<ProductResponse | null>(null);
  const [filters, setFilters] = useState({
    categories: [],
    data: {
      brands: [],
    },
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingFilters, setIsLoadingFilters] = useState<boolean>(true);
  const [openFilters, setOpenFilters] = useState([]);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [priceRange, setPriceRange] = useState([0, 0]);
  const [selectedSort, setSelectedSort] = useState(SORT_OPTIONS?.[0]);
  const [searchParams, setSearchParams] = useSearchParams();
  const prevSearchParamsRef = useRef(searchParams.toString());

  const handleChangeSlider = (min: number, max: number) => {
    setPriceRange([min, max]);
    setIsLoading(true);
  };

  const handleChangeSortValue = (value) => {
    const selectedOption = SORT_OPTIONS.find((opt) => opt.value === value);
    setSelectedSort(selectedOption);
    setPageNumber(1);
    setIsLoading(true);
  };
  const sort = selectedSort?.sort;

  const handlePageChange = (_, page: number) => {
    setPageNumber(page);
  };

  const handleOpenFilter = (id: string) => {
    setOpenFilters((prev) => {
      if (prev.includes(id)) {
        return prev.filter((filterId) => filterId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const addSearchParams = (filterId: string, key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    const existing = params.getAll(key);
    setIsLoading(true);

    if (existing.includes(value)) {
      const newValues = existing.filter((v) => v !== value);
      params.delete(key);
      newValues.forEach((v) => params.append(key, v));
    } else {
      params.append(key, value);
    }
    setSearchParams(params);
    setPageNumber(1);
  };

  const queryString = searchParams.toString();

  useEffect(() => {
    const getFilters = async () => {
      try {
        const res = await axios.get(`/products-filters?${queryString}`);
        if (res.data) {
          setPriceRange([res.data?.data?.minPrice, res.data?.data?.maxPrice]);
          setFilters(res.data);
        }
      } catch (err) {
        console.error('Error getting filters', err);
      } finally {
        setIsLoadingFilters(false);
      }
    };
    getFilters();
  }, [queryString]);

  useEffect(() => {
    const getFilteredProducts = async () => {
      const queryString = searchParams.toString();
      try {
        const [min, max] = priceRange;

        const res = await axios.get(
          `/products?limit=9&${queryString}&page=${pageNumber}&minPrice=${min}&maxPrice=${max}&sort=${sort}`
        );
        if (res.data) setProducts(res.data);
      } catch (err) {
        console.error(`Error while fetching filtered products ${err}`);
      } finally {
        setIsLoading(false);
      }
    };

    const searchParamsChanged =
      prevSearchParamsRef.current !== searchParams.toString();
    if (searchParamsChanged) {
      prevSearchParamsRef.current = searchParams.toString();
      return;
    }

    const timer = setTimeout(() => {
      if (!isLoadingFilters) {
        getFilteredProducts();
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [pageNumber, priceRange, searchParams, isLoadingFilters, sort]);

  return {
    products,
    filters,
    pageNumber,
    isLoading,
    openFilters,
    searchParams,
    handleOpenFilter,
    addSearchParams,
    handlePageChange,
    priceRange,
    handleChangeSlider,
    isLoadingFilters,
    selectedSort,
    handleChangeSortValue,
  };
};
