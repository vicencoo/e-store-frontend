import { Checkbox as MuiCheckbox } from '@mui/material';
import { CheckboxProps } from './types';

export const Checkbox = ({
  name,
  checked,
  value,
  onChange,
  size = 'medium',
}: CheckboxProps) => {
  return (
    <MuiCheckbox
      size={size}
      name={name}
      checked={checked}
      value={value}
      onChange={onChange}
      sx={{
        color: 'black',
        '&.Mui-checked': {
          color: 'black',
        },
        '&:hover': {
          backgroundColor: 'rgba(0,0,0,0.08)',
        },
      }}
      TouchRippleProps={{
        classes: { rippleVisible: 'ripple-black' },
      }}
    />
  );
};
