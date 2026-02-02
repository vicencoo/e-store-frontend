import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { axios } from '../../../api';

export const useLogin = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      const res = await axios.post('/login', data);
      localStorage.setItem('token', res.data.user.token);
      navigate('/');
    } catch (err) {
      console.error(err);
      setErrorMessage(err?.response?.data?.message || err?.message);
    }
  };
  return { errorMessage, handleLogin };
};
