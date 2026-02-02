import { MouseEventHandler, ChangeEvent, ReactNode } from 'react';
import { Attribute, Banner, Brand, Category, Product } from '../../types';

type Columns = {
  key: string;
  header: string;
  className: string;
};

export type DataTableProps = {
  data: Product[] | Brand[] | Category[] | Banner[] | Attribute[];
  onclick?: MouseEventHandler<HTMLDivElement>;
  columns: Columns[];
  onEdit?: (item: Product | Brand | Category | Banner | Attribute) => void;
  onDelete?: (id: string) => void;
  getImageUrl?: (
    item: Product | Brand | Category | Banner | Attribute
  ) => string;
  layout?: 'products' | 'categories' | 'brands' | 'banners' | 'attributes';
  isFavorite?: boolean;
  cursor?: boolean;
  removeFavorite?: (event: ChangeEvent<HTMLInputElement>) => void;
  children?: ReactNode;
};
