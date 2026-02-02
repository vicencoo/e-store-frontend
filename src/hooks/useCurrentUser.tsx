import { useEffect, useState } from 'react';
import { axios } from '../api';

export const useCurrentUser = () => {
  const [user, setUser] = useState(null);

  const getUser = async () => {
    try {
      const res = await axios.get('/currentUser');
      if (res.data) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error('Error getting user', err);
      setUser(null);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return { user };
};
