import { FormEvent, useRef, useState } from 'react';
import { axios } from '../../../api';
import { useNavigate } from 'react-router-dom';

export const useForgotPassword = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const formRef = useRef(null);
  const navigate = useNavigate();

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      const form = new FormData(formRef.current);
      const email = form.get('email');

      await axios.post('/forgot-password', { email });
      navigate('/login');
      setErrorMessage(null);
    } catch (err) {
      setErrorMessage(err?.response?.data?.message || err?.message);
    }
  };
  return { sendEmail, formRef, errorMessage };
};
