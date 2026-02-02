import { ChangeEvent, FormEvent, useState } from 'react';
import { DEFAULT_CONTACT_US } from '../../../utils';
import emailjs from '@emailjs/browser';

export const useContact = () => {
  const [contactForm, setContactForm] = useState(DEFAULT_CONTACT_US);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const emailSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const missingFields = Object.entries(contactForm)
        .filter(([, value]) => !value)
        .map(([field]) => field);

      if (missingFields.length > 0) {
        return alert(
          `Please fill in the following fields: ${missingFields.join(', ')}`
        );
      }

      await emailjs.send(
        'service_nackfg6',
        'template_adzw56k',
        contactForm,
        'W3ZF9DQJIsNYegY60'
      );
      alert('Message sent successfully!');
      setContactForm(DEFAULT_CONTACT_US);
    } catch (err) {
      console.error('Error sending email', err);
    }
  };
  return { handleChange, emailSubmit, contactForm };
};
