import { Button } from '../button/Button';
import { Card } from '../card/Card';
import { Text } from '../text';
import AddIcon from '@mui/icons-material/Add';
import { ManagementCardProps } from './types';

export const ManagementCard = ({
  name,
  text,
  buttonName,
  totalItems,
  onClick,
}: ManagementCardProps) => {
  return (
    <Card px='md:px-8 px-4' className={'border border-gray'}>
      <div className='flex md:flex-row flex-col md:items-center items-start md:justify-between gap-3'>
        <div className='flex flex-col md:gap-3 gap-1'>
          <div className='flex items-end gap-2'>
            {name && (
              <Text
                text={name}
                size='md:text-xl sm:text-lg'
                font='font-medium'
              />
            )}
            {totalItems && (
              <Text
                text={`(${totalItems})`}
                size='md:text-sm text-xs'
                font='font-medium'
                className='text-grey-text-2'
              />
            )}
          </div>
          {text && (
            <Text
              text={text}
              size='md:text-sm text-xs'
              font='font-medium'
              className='text-zinc-500'
            />
          )}
        </div>
        {buttonName && (
          <div className='md:flex md:w-fit w-full'>
            <Button
              name={buttonName}
              endIcon={<AddIcon />}
              onClick={onClick}
              fullWidth
            />
          </div>
        )}
      </div>
    </Card>
  );
};
