import { Brand } from '../../../types';

type Data = {
  totalBrands: number;
  totalPages: number;
};

export type BrandResponse = {
  brands: Brand[];
  data: Data;
};
