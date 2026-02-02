import { Skeleton, Box } from '@mui/material';

export const ProductDetailsSkeleton = () => {
  return (
    <Box
      className={
        'grid md:grid-cols-2 grid-cols-1 gap-3 w-full h-full container md:py-20 py-12'
      }
    >
      <Box>
        <Skeleton width='100%' height={400} variant='rounded' />
      </Box>
      <Box className={'flex flex-col gap-2'}>
        <Skeleton variant='text' height={36} width='70%' />
        <Skeleton variant='text' height={36} width='40%' />
        <Box className='flex gap-3'>
          <Skeleton variant='text' height={36} width='20%' />
          <Skeleton variant='text' height={36} width='5%' />
          <Skeleton variant='text' height={36} width='5%' />
          <Skeleton variant='text' height={36} width='5%' />
          <Skeleton variant='text' height={36} width='5%' />
          <Skeleton variant='text' height={36} width='5%' />
        </Box>
        <Box className='flex gap-4'>
          <Skeleton variant='text' height={55} width='25%' />
          <Skeleton variant='text' height={55} width='25%' />
          <Skeleton variant='text' height={55} width='25%' />
          <Skeleton variant='text' height={55} width='25%' />
        </Box>
        <Box className='grid md:grid-cols-3 grid-cols-2 gap-2'>
          <Skeleton variant='text' height={100} width='100%' />
          <Skeleton variant='text' height={100} width='100%' />
          <Skeleton variant='text' height={100} width='100%' />
          <Skeleton variant='text' height={100} width='100%' />
          <Skeleton variant='text' height={100} width='100%' />
          <Skeleton variant='text' height={100} width='100%' />
        </Box>
        <Skeleton variant='text' height={150} width='100%' />
        <Box className='grid grid-cols-2 gap-3'>
          <Skeleton variant='text' height={70} width='100%' />
          <Skeleton variant='text' height={70} width='100%' />
        </Box>
      </Box>
    </Box>
  );
};
