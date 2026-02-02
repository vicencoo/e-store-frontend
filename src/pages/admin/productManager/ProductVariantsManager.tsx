import { useState } from 'react';
import EuroIcon from '@mui/icons-material/Euro';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { Text } from '../../../components/text';
import { ImageUploader } from '../../../components/imageUploader';
import { Input } from '../../../components/input';

export const ProductVariantsManager = ({ product, handleVariantChange }) => {
  const [openVariants, setOpenVariants] = useState([]);

  const toggleVariant = (id: string) => {
    setOpenVariants((prev) => {
      if (prev.includes(id)) {
        return prev.filter((el) => el !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  return (
    <>
      {product.options.length > 0 && (
        <div className='flex flex-col'>
          <div className='bg-gray -mx-3'>
            <div className='grid grid-cols-6 pl-3 py-2'>
              <Text
                text={'Variant'}
                className='col-span-3 text-middle'
                size='text-sm'
                font={'font-medium'}
              />
              <Text
                text={'Price'}
                className='col-span-2 text-middle'
                size='text-sm'
                font={'font-medium'}
              />

              <Text
                text={'Available'}
                className='col-span-1 text-middle'
                size='text-sm'
                font={'font-medium'}
              />
            </div>
          </div>

          {product.options.map((option) => {
            return (
              <div key={option.id || option._id} className='mb-2'>
                <div
                  className='flex items-center justify-between border border-gray p-1 -mx-3 cursor-pointer'
                  onClick={() => toggleVariant(option.id || option._id)}
                >
                  <div className='flex items-center gap-3'>
                    <div onClick={(e) => e.stopPropagation()}>
                      <ImageUploader
                        height={'h-14'}
                        width={'w-14'}
                        onChange={(param, file) =>
                          handleVariantChange(
                            option.id || option._id,
                            'variantImage',
                            file
                          )
                        }
                        param={option.id || option._id}
                        image={option.variantImage}
                      />
                    </div>
                    <div className='flex flex-col gap-0.5'>
                      <Text
                        text={option.optionValue}
                        className='capitalize text-middle'
                        size='text-xs'
                        font={'font-medium'}
                      />
                      {option.variants.length > 0 && (
                        <span className='text-xs flex items-center gap-0.5'>
                          <Text
                            text={`${option.variants.length} variants`}
                            size='text-xs'
                            font={'font-medium'}
                            className='text-middle'
                          />
                          {openVariants.includes(option?.id || option?._id) ? (
                            <KeyboardArrowUpIcon fontSize='inherit' />
                          ) : (
                            <KeyboardArrowDownIcon fontSize='inherit' />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                  <div
                    className='flex gap-2 w-1/2'
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className='flex w-2/3'>
                      <Input
                        icon={<EuroIcon fontSize='inherit' />}
                        placeholder={'0.00'}
                        type='number'
                        value={option?.relatedPrice || ''}
                        onChange={(e) =>
                          handleVariantChange(
                            option.id || option._id,
                            'relatedPrice',
                            e.target.value
                          )
                        }
                      />
                    </span>
                    <span className='flex w-1/3'>
                      <Input
                        placeholder={'0'}
                        type='number'
                        value={option?.totalAmount || ''}
                        onChange={(e) =>
                          handleVariantChange(
                            option.id || option._id,
                            'totalAmount',
                            e.target.value
                          )
                        }
                      />
                    </span>
                  </div>
                </div>

                {openVariants.includes(option?.id || option?._id) &&
                  option.variants && (
                    <div className='flex flex-col gap-2 py-2'>
                      {option.variants.map((variant) => {
                        const detailKey = `${option.id || option._id}-${
                          variant.id || variant._id
                        }`;

                        return (
                          <div
                            className='flex items-center border-b border-gray  p-1 justify-between -mx-3 relative'
                            key={detailKey}
                          >
                            <div className='flex items-center gap-3 md:pl-7 pl-2'>
                              <ImageUploader
                                height='h-12'
                                width='w-12'
                                onChange={(param, file) => {
                                  handleVariantChange(
                                    variant.id || variant._id,
                                    'variantImage',
                                    file
                                  );
                                }}
                                param={variant.id || variant._id}
                                image={variant.variantImage}
                              />
                              <Text
                                text={variant.variantValue}
                                size='text-sm'
                                font={'font-mono'}
                              />
                            </div>
                            <div className='md:w-1/2 w-7/12'>
                              <div className='grid grid-cols-3 gap-2'>
                                <div className='relative'>
                                  <Text
                                    text={'Price'}
                                    className='text-middle absolute left-1 -top-4'
                                    size='text-xs'
                                    font={'font-medium'}
                                  />
                                  <Input
                                    name='price'
                                    placeholder='0.00'
                                    type='number'
                                    value={variant.price || ''}
                                    onChange={(e) =>
                                      handleVariantChange(
                                        variant.id || variant._id,
                                        'price',
                                        e.target.value
                                      )
                                    }
                                  />
                                </div>
                                <div className='relative'>
                                  <Text
                                    text={'Discount'}
                                    className='text-middle absolute left-1 -top-4'
                                    size='text-xs'
                                    font={'font-medium'}
                                  />
                                  <Input
                                    name='discountPrice'
                                    placeholder='0.00'
                                    type='number'
                                    value={variant.discountPrice || ''}
                                    onChange={(e) =>
                                      handleVariantChange(
                                        variant.id || variant._id,
                                        'discountPrice',
                                        e.target.value
                                      )
                                    }
                                  />
                                </div>
                                <div className='relative'>
                                  <Text
                                    text={'Amount'}
                                    className='text-middle absolute left-1 -top-4'
                                    size='text-xs'
                                    font={'font-medium'}
                                  />
                                  <Input
                                    placeholder='0'
                                    name='stock'
                                    type='number'
                                    value={variant.amount || ''}
                                    onChange={(e) =>
                                      handleVariantChange(
                                        variant.id || variant._id,
                                        'amount',
                                        e.target.value
                                      )
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};
