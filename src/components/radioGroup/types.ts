export type Option = {
  _id?: string;
  label?: string;
  value?: string;
  brand?: string;
};

export type RadioGroupProps = {
  options: Option[];
  value: string | string[];
  name?: string;
  multiple?: boolean;
  onChange: (value: string | string[]) => void;
  getOptionValue?: (option: Option) => string;
  getOptionLabel?: (option: Option) => string;
};
