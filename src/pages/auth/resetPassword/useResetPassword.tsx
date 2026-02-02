import { useState } from 'react';
import { axios } from '../../../api';
import { useNavigate, useParams } from 'react-router-dom';

export const useResetPassword = () => {
  const [data, setData] = useState<{ [key: string]: string }>({});
  const [errorMessage, setErrorMessage] = useState(null);
  const { token } = useParams();
  const navigate = useNavigate();

  const handleChange = (field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const submitPassword = async () => {
    try {
      await axios.post(`/reset-password/${token}`, data);
      setErrorMessage(null);
      navigate('/login');
    } catch (err) {
      setErrorMessage(err?.response?.data?.message || err?.message);
    }
  };

  return { submitPassword, errorMessage, handleChange };
};
