import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup as RadioGrp,
} from '@mui/material';
import { RadioGroupProps } from './types';

const capitalize = (str: string) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const RadioGroup = ({
  options = [],
  value,
  name,
  onChange,
  multiple = false,
  getOptionValue = (option) => option.value,
  getOptionLabel = (option) => option.label,
}: RadioGroupProps) => {
  const handleChange = (optionValue) => {
    if (multiple) {
      const currentValues = Array.isArray(value) ? value : [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter((v) => v !== optionValue)
        : [...currentValues, optionValue];
      onChange(newValues);
    } else {
      onChange(optionValue);
    }
  };

  const isSelected = (optionValue) => {
    if (multiple) {
      return Array.isArray(value) && value.includes(optionValue);
    }
    return value === optionValue;
  };

  return (
    <FormControl>
      <RadioGrp row name={name} value={multiple ? undefined : value}>
        {options.map((option) => {
          const optionValue = getOptionValue(option);
          const optionLabel = getOptionLabel(option);

          return (
            <FormControlLabel
              key={optionValue}
              value={optionValue}
              label={capitalize(optionLabel)}
              control={
                <Radio
                  checked={isSelected(optionValue)}
                  onChange={() => handleChange(optionValue)}
                  onClick={(e) => {
                    if (multiple && isSelected(optionValue)) {
                      e.preventDefault(); // allow deselect in multiple mode
                      handleChange(optionValue);
                    }
                  }}
                  sx={{
                    color: 'gray',
                    '&.Mui-checked': { color: '#5da8ff' },
                  }}
                />
              }
              sx={{
                color: 'grey',
                fontWeight: 500,
                '& .MuiFormControlLabel-label': {
                  color: 'grey',
                  transition: 'color 0.2s',
                },
                '& .Mui-checked + .MuiFormControlLabel-label': {
                  color: '#5da8ff',
                },
              }}
            />
          );
        })}
      </RadioGrp>
    </FormControl>
  );
};
