import { Skeleton, Box } from '@mui/material';

export const FilterSkeleton = () => {
  return (
    <Box className='flex w-full flex-col gap-10 md:pt-10 pt-3'>
      <Box className='flex flex-col gap-3'>
        <Box>
          <Skeleton height={30} />
        </Box>
        <Box className='flex w-full justify-between'>
          <Skeleton width='20%' height={40} />
          <Skeleton width='20%' height={40} />
        </Box>
      </Box>
      <Box className='flex flex-col'>
        <Box className='flex w-full justify-between'>
          <Skeleton width={150} />
          <Skeleton width={20} />
        </Box>
        <Skeleton height={2} />
      </Box>
      <Box className='flex flex-col'>
        <Box className='flex w-full justify-between'>
          <Skeleton width={150} />
          <Skeleton width={20} />
        </Box>
        <Skeleton height={2} />
      </Box>
    </Box>
  );
};
