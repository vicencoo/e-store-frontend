import { Checkbox } from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';
import { useState } from 'react';
import { FavoriteToggleProps } from './types';

export const FavoriteToggle = ({
  onChange,
  checked,
  size = 'large',
}: FavoriteToggleProps) => {
  const [favorite, setFavorite] = useState(checked || false);
  const onFavorite = () => {
    onChange();
    setFavorite(!favorite);
  };
  return (
    <Checkbox
      checked={favorite}
      onChange={onFavorite}
      icon={<FavoriteBorder fontSize={size} />}
      checkedIcon={<Favorite fontSize={size} className='text-red-500' />}
      sx={{
        '&.Mui-checked:hover': {
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
        },
      }}
    />
  );
};
