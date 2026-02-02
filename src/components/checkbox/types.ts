export type CheckboxProps = {
  name?: string;
  checked?: boolean;
  value?: string;
  size?: 'small' | 'medium' | 'large';
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean
  ) => void;
};
