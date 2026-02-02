import { Skeleton, Box } from '@mui/material';

export const ProductCardSkeleton = () => {
  return (
    <Box className='h-full rounded-lg p-6 flex flex-col gap-4 bg-white shadow-lg'>
      <Box className='flex justify-end w-full'>
        <Skeleton variant='circular' width={32} height={32} />
      </Box>
      <Box className='flex justify-center'>
        <Skeleton variant='rounded' width={160} height={180} />
      </Box>
      <Box className='flex flex-col gap-1'>
        <Skeleton variant='text' width='90%' height={24} className='mx-auto' />
        <Skeleton variant='text' width='90%' height={24} className='mx-auto' />
      </Box>

      <Box className='flex flex-col gap-2 mt-auto'>
        <Skeleton variant='text' width='50%' height={32} className='mx-auto' />
        <Skeleton
          variant='rectangular'
          width='100%'
          height={40}
          className='rounded-md'
        />
      </Box>
    </Box>
  );
};
