import Rating from '@mui/material/Rating';
import { SyntheticEvent } from 'react';

type StarRatingProps = {
  value?: number;
  readOnly?: boolean;
  onChange?: (
    event: SyntheticEvent<Element, Event>,
    value: number | null
  ) => void;
};

export const StarRating = ({
  value,
  onChange,
  readOnly = false,
}: StarRatingProps) => {
  return (
    <Rating
      name='rating'
      value={value}
      precision={1}
      onChange={
        readOnly ? undefined : (event, newValue) => onChange?.(event, newValue)
      }
      readOnly={readOnly}
    />
  );
};
