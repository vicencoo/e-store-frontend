import { useEffect, useState } from 'react';
import { axios } from '../../../api';
import { User } from '../../../types';

export const useUserProfile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [edit, setEdit] = useState<boolean>(false);
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState<User>({
    username: user?.username || '',
    email: user?.email || '',
    profileImage: user?.profileImage || null,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (edit && user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        profileImage: user.profileImage || null,
      });
    }
  }, [edit, user]);

  const handleEditMode = () => {
    setEdit(!edit);
  };

  const getUser = async () => {
    try {
      const res = await axios.get('/currentUser');
      if (!res.data) {
        return console.error('No user found.');
      }
      setUser(res.data.user);
    } catch (err) {
      console.error('Error fetching user', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getOrders = async () => {
    const res = await axios.get('/orders');
    if (res.data) setOrders(res.data);
  };

  useEffect(() => {
    getUser();
    getOrders();
  }, []);

  const handleEditUser = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('email', formData.email);
      data.append('username', formData.username);
      data.append('profileImage', formData.profileImage);
      await axios.post('/edit-currentUser', data);
      await getUser();
      setEdit(false);
    } catch (err) {
      console.error('Error while editing user.', err);
    }
  };

  return {
    user,
    handleEditUser,
    edit,
    handleEditMode,
    formData,
    setFormData,
    orders,
    isLoading,
  };
};
