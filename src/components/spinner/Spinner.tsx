import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { SpinnerProps } from './type';

export const Spinner = ({ color = 'inherit' }: SpinnerProps) => {
  return (
    <Box sx={{ display: 'flex' }}>
      <CircularProgress color={color} />
    </Box>
  );
};
