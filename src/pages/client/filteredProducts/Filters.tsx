import { useState } from 'react';
import { Text } from '../../../components/text';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { Checkbox } from '../../../components/checkbox';
import { RangeSlider } from './RangeSlider';

export const Filters = ({
  brands,
  addSearchParams,
  searchParams,
  filters,
  openFilters,
  handleOpenFilter,
  handleChangeSlider,
  priceRange,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [openCategory, setOpenCategory] = useState<boolean>(false);

  const handleOpenBrandFilter = () => {
    setIsOpen(!isOpen);
  };

  const handleOpenCategory = () => {
    setOpenCategory(!openCategory);
  };

  return (
    <div className='flex flex-col gap-3 md:pt-10 pt-3'>
      <RangeSlider
        priceRange={priceRange}
        handleChangeSlider={handleChangeSlider}
        min={filters?.data.minPrice}
        max={filters?.data.maxPrice}
      />
      <div className='flex border-b border-border-bottom py-3 select-none'>
        <div
          className='flex w-full justify-between cursor-pointer items-center'
          onClick={handleOpenCategory}
        >
          <Text
            text={'Categories'}
            size='text-xl'
            font={'font-medium'}
            className='cursor-pointer'
          />
          {openCategory ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        </div>
      </div>

      {openCategory && filters?.categories && (
        <div className='flex flex-col items-start gap-2'>
          {filters?.categories.map((categ) => {
            const key = Object.keys(categ).find((k) => k !== '_id');
            const value = categ[key];
            return (
              <div key={categ._id} className='flex items-center gap-2'>
                <Checkbox
                  checked={searchParams.getAll('category').includes(value)}
                  onChange={() => addSearchParams(categ._id, 'category', value)}
                />
                <span className='flex gap-2 items-center'>
                  <Text
                    text={categ.name}
                    font='font-medium'
                    className='capitalize'
                  />
                </span>
              </div>
            );
          })}
        </div>
      )}

      {brands && (
        <div className='flex flex-col gap-3 select-none'>
          <div className='flex items-center justify-between border-b border-border-bottom py-3'>
            <div
              className='flex w-full justify-between items-center cursor-pointer'
              onClick={handleOpenBrandFilter}
            >
              <Text
                text={'Brands'}
                size='text-xl'
                font={'font-medium'}
                className='cursor-pointer'
              />
              {isOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </div>
          </div>
          {isOpen && brands && (
            <div className='flex flex-col items-start gap-2'>
              {brands.map((item) => {
                const key = Object.keys(item).find((k) => k !== '_id');
                const value = item[key];
                return (
                  <div key={item._id} className='flex items-center gap-2'>
                    <Checkbox
                      checked={searchParams.getAll(key).includes(value)}
                      onChange={() => addSearchParams(item._id, key, value)}
                    />
                    <span className='flex gap-2 items-center'>
                      <Text
                        text={item.brand}
                        font='font-medium'
                        className='capitalize'
                      />
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {filters?.data?.attributes &&
        filters?.data?.attributes.map((item) => {
          const isOpen = openFilters.includes(item._id);
          return (
            <div className='flex flex-col gap-3 select-none' key={item._id}>
              <div className='flex items-center justify-between border-b border-border-bottom py-3'>
                <div
                  className='flex items-center w-full justify-between cursor-pointer'
                  onClick={() => handleOpenFilter(item._id)}
                >
                  <Text
                    text={item.label}
                    size='text-xl'
                    font={'font-medium'}
                    className='cursor-pointer'
                  />
                  {isOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                </div>
              </div>

              {isOpen && (
                <div className='flex flex-col gap-2'>
                  {item.values.map((value) => (
                    <div className='flex items-center' key={value.value}>
                      <Checkbox
                        checked={searchParams
                          .getAll(item.name)
                          .includes(value.value)}
                        onChange={() =>
                          addSearchParams(item._id, item.name, value.value)
                        }
                      />
                      <span className='flex gap-1 items-end'>
                        <Text text={value.value} font='font-medium' />
                        <Text
                          text={`(${value.count})`}
                          size='text-xs'
                          font='font-medium'
                          className='text-dark-gray'
                        />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
};
