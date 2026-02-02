import { ChangeEvent } from 'react';

export type ImageUploaderProps = {
  name?: string;
  image: string | File;
  onChange: (event: ChangeEvent<HTMLInputElement>, file: File | null) => void;
  width?: string;
  height?: string;
  param?: string;
  object?: 'contain' | 'cover' | 'none' | 'fill';
  rounded?: string;
};
