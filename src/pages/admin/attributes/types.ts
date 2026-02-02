import { Attribute } from '../../../types';

type Data = {
  totalItems: number;
  totalPages: number;
};

export type AttributesResponse = {
  attributes: Attribute[];
  data: Data;
};
