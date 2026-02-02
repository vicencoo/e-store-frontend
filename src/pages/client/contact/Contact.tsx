import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import { Text } from '../../../components/text';
import { FormCard } from '../../../components/formCard';
import { useContact } from './useContact';
import { ContactForm } from './ContactForm';

const CONTACT_INFO = [
  {
    id: 1,
    icon: <EmailOutlinedIcon />,
    name: 'Email',
    info: 'youremail@gmail.com',
    detail: `We'll respond within 24 hours`,
  },
  {
    id: 2,
    icon: <CallOutlinedIcon />,
    name: 'Call Us',
    info: '+1 (555) 123-4567',
    detail: `Mon-Fri, 9AM-6PM EST`,
  },
  {
    id: 3,
    icon: <LocationOnOutlinedIcon />,
    name: 'Visit Us',
    info: `123 Commerce Street`,
    detail: `Tirana, TR 10001`,
  },
  {
    id: 4,
    icon: <AccessTimeOutlinedIcon />,
    name: 'Business Hours',
    info: `Monday - Friday`,
    detail: `9:00 AM - 6:00 PM EST`,
  },
];

export const Contact = () => {
  const { handleChange, emailSubmit, contactForm } = useContact();
  return (
    <div className='flex flex-col mb-20 min-h-screen gap-10'>
      <div className='flex flex-col text-center gap-3 bg-gradient-to-r from-indigo-400 to-indigo-600 w-full py-14'>
        <Text
          text={'Get in Touch'}
          size='text-4xl'
          font='font-medium'
          className='text-white'
        />
        <Text
          text={`Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.`}
          size='text-xl'
          font='font-medium'
          className='text-white'
        />
      </div>
      <div className='flex flex-col gap-10 items-center justify-center md:mx-0 mx-1'>
        <ContactForm
          handleChange={handleChange}
          emailSubmit={emailSubmit}
          contactForm={contactForm}
        />

        <FormCard>
          <div className='flex flex-col gap-4 px-5'>
            <Text
              text={'Contact Information'}
              size='text-xl'
              font='font-medium'
            />

            {CONTACT_INFO.map((item) => (
              <div className='flex items-center gap-4' key={item.id}>
                <div className='flex w-12 h-12 items-center justify-center bg-indigo-100 rounded-lg'>
                  <span className='text-indigo-600'>{item.icon}</span>
                </div>
                <div className='flex flex-col gap1-'>
                  <Text text={item.name} font='font-medium' />
                  <div className='flex flex-col'>
                    <Text text={item.info} size='text-sm' font='font-medium' />
                    <Text
                      text={item.detail}
                      size='text-sm'
                      font='font-medium'
                      className='text-grey-text-2'
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FormCard>
      </div>
    </div>
  );
};
