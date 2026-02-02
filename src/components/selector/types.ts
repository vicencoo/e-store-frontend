import { SelectChangeEvent } from '@mui/material';

type SelectorOption = {
  value: string;
  label: string;
};

export type SelectorProps = {
  value: string;
  name?: string;
  label?: string;
  options: SelectorOption[];
  border?: 'black' | 'white' | 'blue';
  multiple?: boolean;
  onChange: (event: SelectChangeEvent<string | string[]>) => void;
};
