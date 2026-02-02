import { useNavigate } from 'react-router-dom';
import { axios } from '../../../api';
import { ChangeEvent, FormEvent, useState } from 'react';

export const useSignup = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      setErrorMessage(null);

      const data = { ...formData };
      if (!data.password || !data.confirmPassword) {
        setErrorMessage('Please enter and confirm your password.');
        return;
      }
      if (data.password !== data.confirmPassword) {
        setErrorMessage('Password and confirm password do not match.');
        return;
      }
      const res = await axios.post('/signup', data);
      if (!res.data) {
        return setErrorMessage("Can't create user!!");
      }
      navigate('/login');
    } catch (err) {
      setErrorMessage(err?.response?.data?.message || err?.message);
    }
  };

  return { errorMessage, formData, handleChange, handleSubmit };
};
