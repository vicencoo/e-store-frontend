export enum Roles {
  USER = 'user',
  ADMIN = 'admin',
}
export type Variant = {
  id?: string;
  _id?: string;
  variantValue: string;
  price: number;
  discountPrice?: number;
  amount: number;
  variantImage: string;
};

export type Option = {
  id?: string;
  _id?: string;
  optionValue: string;
  colorCode: string;
  relatedPrice: number;
  totalAmount: number;
  variantImage: string;
  variants?: Variant[];
};

export type ProductCategory = {
  _id?: string;
  name: string;
};

export type Specs = Record<string, string>;

export type SpecsDetailed = {
  name: string;
  label: string;
  attributeIcon: string;
  value: string;
};

export type ProdBrand = {
  _id?: string | number;
  brand?: string;
};

export type ProductToSend = {
  _id?: string;
  title?: string;
  description?: string;
  productImage?: string | File | null;
  price?: number | string;
  discountPrice?: number | string;
  brand?: string | null;
  specs?: Specs;
  category?: string[];
  options?: Option[];
  amount?: number | string;
};

export type Product = {
  _id?: string;
  title?: string;
  description?: string;
  productImage?: string | File | null;
  price?: number | string;
  discountPrice?: number | string;
  brand?: {
    _id: string;
    brand: string;
  };
  isFavorite?: boolean;
  specs?: Specs;
  category?: string[];
  options?: Option[];
  amount?: number | string;
  minPrice?: number;
  maxPrice?: number;
  specsDetailed?: SpecsDetailed[];
};

export type Brand = {
  _id?: string;
  brand: string;
  brandImage?: string;
  showOnHomepage: boolean;
  description?: string;
  url?: string;
};

export type Category = {
  _id?: string;
  name: string;
  icon: string | File;
  showOnHomepage: boolean;
  description?: string;
  brands?: Brand[];
  attributes?: Attribute[];
};

export type Banner = {
  _id?: string;
  bannerName: string;
  bannerTitle: string;
  bannerImage: string;
  mainBanner: boolean;
  url: string;
  bannerDescription: string;
};

type AttributeValues = {
  _id: string;
  value: string;
};

export type Attribute = {
  _id?: string;
  name: string;
  values?: (string | AttributeValues)[];
  label: string;
  attributeIcon?: string | null;
  categoryId?: string[];
};

export type UserToken = {
  _id: string;
  email: string;
  role: Roles;
};

type Pagination = {
  totalPages: number;
  totalProducts: number;
};

export type ProductResponse = {
  products: Product[];
  pagination: Pagination;
};

export type CategoryResponse = {
  categories: Category[];
  totalPages: number;
  totalCategories: number;
};

export type User = {
  _id?: string;
  username: string;
  email: string;
  profileImage: string | File;
  createdAt?: string | number;
};
