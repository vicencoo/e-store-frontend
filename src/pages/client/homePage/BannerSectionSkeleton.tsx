import { Skeleton, Box } from '@mui/material';

type RowProps = {
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'rectangular' | 'rounded' | 'circular';
  className?: string;
};

const Row = ({ width = '90%', height = 12, variant, className }: RowProps) => {
  return (
    <Skeleton
      width={width}
      height={height}
      variant={variant}
      className={className}
      sx={{ bgcolor: 'grey.100' }}
    />
  );
};

export const BannerSectionSkeleton = () => {
  return (
    <Box className='flex w-full h-full bg-black-banner'>
      <Box className='grid md:grid-cols-2 grid-cols-1 gap-3 container md:py-5 py-20 '>
        <Box className='flex flex-col gap-6 md:py-28 md:items-start items-center justify-center'>
          <Row width={'25%'} height={30} />
          <Row width='75%' height={60} />
          <Row width='65%' height={15} />
          <Row width='25%' height={60} />
        </Box>
        <Box className='flex justify-center items-center h-full'>
          <Row height={'100%'} />
        </Box>
      </Box>
    </Box>
  );
};
