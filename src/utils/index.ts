export const DEFAULT_URL = 'http://localhost:7000';

export const DEFAULT_CATEGORY = {
  name: '',
  description: '',
  icon: null,
  brands: [],
  attributes: [],
  showOnHomepage: false,
};

export const DEFAULT_PRODUCT_DATA = {
  title: '',
  description: '',
  productImage: null,
  price: null,
  discountPrice: null,
  amount: null,
  category: [],
  brand: null,
  specs: {},
  options: [],
};

export const INITIAL_FORM_STATE = {
  show: false,
  name: '',
  values: [''],
  colorCodes: [''],
  editId: null,
};

export const DEFAULT_BRAND_DATA = {
  brand: '',
  description: '',
  showOnHomepage: false,
  url: '',
  brandImage: null,
};

export const DEFAULT_CONTACT_US = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export const DEFAULT_BANNER_DATA = {
  bannerTitle: '',
  bannerName: '',
  bannerDescription: '',
  url: '',
  bannerImage: null,
  mainBanner: false,
};

export const DEFAUTL_ATTRIBUTES_DATA = {
  name: '',
  label: '',
  attributeIcon: null,
  values: [],
};

export const SIDEBAR_ITEMS = [
  { text: 'Home', path: '/' },
  { text: 'Add Product', path: '/add-product' },
  { text: 'Add Category', path: '/add-category' },
  { text: 'Products', path: '/manage-products' },
  { text: 'Categories', path: '/manage-categories' },
  { text: 'Brands', path: '/manage-brands' },
  { text: 'Banners', path: '/manage-banners' },
  { text: 'Attributes', path: '/manage-attributes' },
];

export const SORT_OPTIONS = [
  { _id: 1, label: 'Newest First', value: 'Newest First', sort: 'newest' },
  { _id: 2, label: 'Oldest First', value: 'Oldest First', sort: 'oldest' },
  {
    _id: 3,
    label: 'Price: High to Low',
    value: 'Price: High to Low',
    sort: 'desc',
  },
  {
    _id: 4,
    label: 'Price: Low to High',
    value: 'Price: Low to High',
    sort: 'asc',
  },
];

export const MENU_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
];

export const IMAGE_DATA = [
  {
    src: '/bannerImg/ps5.png',
    className:
      'absolute w-96 md:-bottom-10 -bottom-20 md:-left-20 -left-32 -rotate-12',
  },
  {
    src: '/bannerImg/17-pro.png',
    className:
      'absolute md:w-64 w-36 md:-top-8 md:right-6 -right-4 -top-10 -rotate-12',
  },
  {
    src: '/bannerImg/16.png',
    className:
      'absolute md:w-64 w-40 md:-bottom-14 md:right-4 -bottom-20 right-0',
  },
  {
    src: '/bannerImg/watch.png',
    className: 'absolute md:w-36 w-28 bottom-10 -right-14 ',
  },
  {
    src: '/bannerImg/macbook.png',
    className:
      'absolute md:w-1/3 w-1/2 md:top-4 md:-left-20 top-0 -left-4 rotate-12',
  },
];
