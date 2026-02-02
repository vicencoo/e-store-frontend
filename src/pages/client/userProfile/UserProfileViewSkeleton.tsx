import { Skeleton, Box } from '@mui/material';

export const UserProfileViewSkeleton = () => {
  return (
    <Box className='grid md:grid-cols-2 grid-cols-1 w-full'>
      <Box className='col-span-1 flex md:flex-row flex-col items-center gap-3'>
        <Box>
          <Skeleton width={130} height={130} variant='circular' />
        </Box>
        <Box className='flex flex-col gap-3'>
          <Skeleton width={300} height={25} />
          <Skeleton width={300} height={25} />
          <Skeleton width={300} height={25} />
        </Box>
      </Box>
      <Box className='col-span-1 flex items-center md:justify-end justify-center'>
        <Skeleton width={200} height={80} />
      </Box>
    </Box>
  );
};
