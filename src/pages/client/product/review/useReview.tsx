import { FormEvent, useEffect, useState } from 'react';
import { axios } from '../../../../api';

export const useReview = (prodId: string) => {
  const [error, setError] = useState(null);
  const [openAddReview, setOpenAddReview] = useState<boolean>(false);
  const [value, setValue] = useState(null);
  const [reviewPage, setReviewPage] = useState<number>(1);
  const [data, setData] = useState({
    reviews: [],
    ratingAverage: 0,
    ratingCounts: {},
    totalReviews: 0,
    totalPages: 0,
  });

  const handleLoadMore = () => setReviewPage((prev) => prev + 1);

  const getReviews = async () => {
    if (!prodId) return;
    const res = await axios.get(
      `/reviews?prodId=${prodId}&limit=2&page=${reviewPage}`
    );
    if (res.data) setData(res.data);
  };

  useEffect(() => {
    getReviews();
  }, [prodId, reviewPage]);

  const handleAddReview = () => {
    setOpenAddReview(!openAddReview);
    setValue(null);
  };

  const handleSubmitReview = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prodId) return;
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      await axios.post(`/add-review?prodId=${prodId}`, data);
      getReviews();
      handleAddReview();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };
  const isLogged = localStorage.getItem('token');

  return {
    handleSubmitReview,
    value,
    setValue,
    error,
    openAddReview,
    handleAddReview,
    data,
    isLogged,
    handleLoadMore,
    reviewPage,
  };
};
