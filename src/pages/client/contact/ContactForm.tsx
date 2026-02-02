import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { Input } from '../../../components/input';
import { FormCard } from '../../../components/formCard';

export const ContactForm = ({ handleChange, emailSubmit, contactForm }) => {
  return (
    <FormCard className={'gap-7'}>
      <div className='flex items-center gap-2'>
        <ChatBubbleOutlineOutlinedIcon
          className='text-indigo-500'
          fontSize='small'
        />
        <Text text={'Send us a Message'} size='text-xl' font='font-medium' />
      </div>
      <form className='flex flex-col gap-5' onSubmit={emailSubmit}>
        <Input
          label={'Your Name'}
          labelColor='text-middle'
          placeholder={'Write your name...'}
          name={'name'}
          value={contactForm.name}
          onChange={handleChange}
        />

        <Input
          label={'Your Email'}
          labelColor='text-middle'
          placeholder={'youremail@gmail.com'}
          name={'email'}
          type='email'
          value={contactForm.email}
          onChange={handleChange}
        />

        <Input
          label={'Subject'}
          labelColor='text-middle'
          placeholder={'How can we help you?'}
          name={'subject'}
          value={contactForm.subject}
          onChange={handleChange}
        />

        <Input
          label={'Message'}
          labelColor='text-middle'
          placeholder={'Tell us more about your problem...'}
          name={'message'}
          multiline
          value={contactForm.message}
          onChange={handleChange}
        />

        <div className='flex justify-center'>
          <Button
            name={'send message'}
            type={'submit'}
            endIcon={<SendOutlinedIcon className='text-indigo-500' />}
          />
        </div>
      </form>
    </FormCard>
  );
};
