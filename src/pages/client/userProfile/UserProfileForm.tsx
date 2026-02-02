import { Button } from '../../../components/button';
import { ImageUploader } from '../../../components/imageUploader';
import { Input } from '../../../components/input';

export const UserProfileForm = ({ handleEditUser, formData, setFormData }) => {
  const profileImage =
    formData?.profileImage instanceof File ||
    typeof formData?.profileImage === 'string'
      ? formData.profileImage
      : null;

  return (
    <div className='flex md:flex-row flex-col md:gap-0 gap-6 items-center  w-full'>
      <div className='flex md:flex-row flex-col items-center w-full gap-10'>
        <div className=' h-28 w-28 overflow-hidden'>
          <ImageUploader
            height='h-full'
            width='w-full'
            rounded='rounded-full'
            object='cover'
            image={profileImage}
            onChange={(id, file) =>
              setFormData({ ...formData, profileImage: file })
            }
          />
        </div>
        <div className='flex flex-col gap-4'>
          <Input
            label={'Username'}
            placeholder='Enter new username'
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
          />
          <Input
            label={'Email'}
            placeholder={'Enter new email'}
            value={formData.email}
            type='email'
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
      </div>
      <div className='flex w-full md:justify-end justify-center'>
        <Button
          name={'Save Profile'}
          type={'submit'}
          onClick={handleEditUser}
        />
      </div>
    </div>
  );
};
