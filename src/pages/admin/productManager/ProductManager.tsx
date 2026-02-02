import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import { Input } from '../../../components/input';
import { Text } from '../../../components/text';
import { Selector } from '../../../components/selector';
import { Button } from '../../../components/button';
import { RadioGroup } from '../../../components/radioGroup';
import { ImageUploader } from '../../../components/imageUploader';
import { FormCard } from '../../../components/formCard';
import { ProductVariantsManager } from './ProductVariantsManager';
import { ProductOptionsManager } from './ProductOptionsManager';
import { useProductManager } from './useProductManager';

export const ProductManager = () => {
  const navigate = useNavigate();
  const {
    product,
    setProduct,
    categories,
    brands,
    attributes,
    handleSubmitForm,
    handleVariantChange,
    error,
  } = useProductManager();

  return (
    <div className='flex flex-col items-center gap-5 my-5 container'>
      <FormCard className={'gap-3'}>
        <span className='pb-3'>
          <Text
            text={product?._id ? `Edit ${product.title}` : 'Add new product'}
            size='text-2xl'
            font='font-medium'
          />
        </span>
        {error && (
          <span className='flex justify-center'>
            <Text
              text={error}
              size='text-sm'
              font='font-semibold'
              className='text-red-500'
            />
          </span>
        )}
        <Input
          label={'Title'}
          placeholder='Product Title'
          value={product.title || ''}
          onChange={(e) => setProduct({ ...product, title: e.target.value })}
        />

        <Input
          multiline
          label={'Description'}
          value={product.description || ''}
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
        />

        <div className='flex flex-col gap-2'>
          <Text text={'Media'} size='text-sm' font={'font-semibold'} />
          <div className='flex'>
            <ImageUploader
              width={'w-36'}
              height={'h-auto min-h-36'}
              name={'productImage'}
              image={product.productImage}
              onChange={(id, file) => {
                setProduct({ ...product, productImage: file });
              }}
            />
          </div>
        </div>

        <div className='flex gap-5'>
          <div className='flex-1'>
            <Input
              placeholder='Product Price'
              label={'Price'}
              value={product.price || ''}
              type='number'
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
            />
          </div>
          <div className='flex-1'>
            <Input
              label={'Discount Price'}
              placeholder='Product Discount Price'
              value={product.discountPrice || ''}
              type='number'
              onChange={(e) =>
                setProduct({ ...product, discountPrice: e.target.value })
              }
            />
          </div>
          <div className='flex-1'>
            <Input
              label={'Amount'}
              placeholder='Product Amount'
              value={product.amount || ''}
              type='number'
              onChange={(e) =>
                setProduct({ ...product, amount: e.target.value })
              }
            />
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <Text text={'Category'} size='text-sm' font={'font-semibold'} />

          <RadioGroup
            options={categories.map((categ) => ({
              label: categ.name,
              value: categ._id,
            }))}
            value={product.category || []}
            onChange={(selectedIds: string[]) => {
              setProduct((prev) => ({
                ...prev,
                category: selectedIds,
              }));
            }}
            multiple
          />

          {brands && brands.length > 0 && (
            <div className='flex flex-col gap-1'>
              <Text
                text={'Product Brand'}
                size='text-sm'
                font={'font-semibold'}
              />
              <RadioGroup
                options={brands.map((brand) => ({
                  label: brand.brand,
                  value: brand._id,
                }))}
                value={product.brand ?? null}
                onChange={(selectedId) => {
                  setProduct({ ...product, brand: selectedId as string });
                }}
              />
            </div>
          )}

          {attributes && attributes?.length > 0 && (
            <div className='flex flex-col gap-1'>
              <Text
                text={'Product Attributes'}
                size='text-sm'
                font={'font-semibold'}
                className=' py-2'
              />
              <div className='grid md:grid-cols-3 grid-cols-2 gap-3'>
                {attributes.map((attribute) => (
                  <div className='flex flex-col gap-1' key={attribute.name}>
                    <Text text={attribute.label} />
                    <Selector
                      name={attribute.name}
                      options={attribute.values.map((v) => ({
                        label: v.value,
                        value: v.value,
                      }))}
                      value={product.specs[attribute.name] || ''}
                      onChange={(e) =>
                        setProduct((prev) => ({
                          ...prev,
                          specs: {
                            ...prev.specs,
                            [attribute.name]: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </FormCard>

      <FormCard className={'gap-5'}>
        <Text text={'Options and Variants'} size='text-sm' font={'font-bold'} />

        {!product._id && <ProductOptionsManager setProduct={setProduct} />}

        <ProductVariantsManager
          product={product}
          handleVariantChange={handleVariantChange}
        />
      </FormCard>

      <div className='flex md:w-3/5 w-full justify-between'>
        <Button
          name={'Cancel'}
          onClick={() => navigate('/manage-products')}
          endIcon={<CloseIcon />}
          hoverColor={'red'}
        />
        <Button name={'Save Product'} onClick={handleSubmitForm} />
      </div>
    </div>
  );
};
