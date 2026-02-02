import { createContext, useEffect, useState } from 'react';
import { axios } from '../../api';

// eslint-disable-next-line react-refresh/only-export-components
export const FavoritesContext = createContext();

const FavoritesProvider = ({ children }) => {
  const [favData, setFavData] = useState({
    favorites: [],
    count: 0,
    totalPages: 0,
  });
  const [pageNumber, setPageNumber] = useState(1);

  const handlePageChange = (event, page) => {
    setPageNumber(page);
  };

  const getFavorites = async () => {
    try {
      const res = await axios.get(`/favorites?page=${pageNumber}`);
      setFavData(res.data);
    } catch (err) {
      console.error('Error fetching favorites', err);
    }
  };

  useEffect(() => {
    getFavorites();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNumber]);

  const handleFavorites = async (prod) => {
    try {
      await axios.post('/handle-favorites', { prodId: prod._id });
      setFavData((prev) => {
        const isFavorite = prev.favorites.some((fav) => fav._id === prod._id);
        const newCount = isFavorite ? prev.count - 1 : prev.count + 1;
        return { ...prev, count: newCount };
      });
      await getFavorites();
    } catch (err) {
      console.error('Error updating Favorites', err);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        setPageNumber,
        handlePageChange,
        favData,
        pageNumber,
        handleFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;
