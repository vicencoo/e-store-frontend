import Slider from '@mui/material/Slider';
import { Text } from '../../../components/text';

export const RangeSlider = ({ priceRange, handleChangeSlider, min, max }) => {
  const changeSlider = (event, newValue) => {
    if (handleChangeSlider) handleChangeSlider(newValue[0], newValue[1]);
  };

  return (
    <div className='flex flex-col gap-3'>
      <Slider
        value={priceRange}
        onChange={changeSlider}
        valueLabelDisplay='auto'
        min={min}
        max={max}
        step={1}
        sx={{
          color: 'black',
          '& .MuiSlider-thumb': { border: '2px solid black' },
          '& .MuiSlider-rail': { color: '#ccc' },
          '& .MuiSlider-valueLabel': {
            backgroundColor: 'black',
            color: 'white',
            fontWeight: 'bold',
          },
        }}
      />
      <span className='flex justify-between'>
        <Text
          text={`Min: €${priceRange[0]}`}
          size='text-sm'
          font='font-medium'
        />
        <Text
          text={`Max: €${priceRange[1]}`}
          size='text-sm'
          font='font-medium'
        />
      </span>
    </div>
  );
};
