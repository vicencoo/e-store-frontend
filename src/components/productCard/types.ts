import { ChangeEvent } from 'react';
import { Product } from '../../types';

export type ProductCardProps = {
  handleFavorites?: (
    event: ChangeEvent<HTMLInputElement>,
    checked: boolean
  ) => void;
  className?: string;
  prod: Product;
  key?: string | number;
};
