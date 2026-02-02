import { useNavigate, useParams } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import CachedIcon from '@mui/icons-material/Cached';
import { Button } from '../../../components/button';
import { Card } from '../../../components/card';
import { Text } from '../../../components/text';
import { ImageUploader } from '../../../components/imageUploader';
import { CategoryCard } from '../../../components/categoryCard';
import { useCategoryManager } from './useCategoryManager';
import { Checkbox } from '../../../components/checkbox';
import { Input } from '../../../components/input';
import { RadioGroup } from '../../../components/radioGroup';

export const CategoryManager = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { handleSubmit, category, setCategory, brands, attributes, error } =
    useCategoryManager();

  return (
    <div className='flex flex-col'>
      <div className='grid md:grid-cols-3 grid-cols-1 gap-10'>
        <div className='container md:my-20 my-10 flex flex-col gap-10 items-center col-span-2'>
          <Card>
            <Text
              text='Add new category'
              size='text-2xl'
              font='font-semibold'
            />
            <Text
              text={error}
              size='text-sm'
              font='font-medium'
              className='text-red-500 flex justify-center'
            />
            <div className='flex items-center gap-3'>
              <div className='flex-1'>
                <Input
                  label={'Category Name'}
                  labelColor='text-middle'
                  placeholder='Category Name'
                  value={category.name}
                  onChange={(e) =>
                    setCategory((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />
              </div>
              <ImageUploader
                width='w-20'
                height='h-20'
                name='icon'
                image={category.icon}
                onChange={(id, file) => {
                  setCategory({ ...category, icon: file });
                }}
              />
            </div>

            <Input
              label={'Category description'}
              labelColor='text-middle'
              placeholder='OPTIONAL... write a description for the category'
              value={category.description}
              onChange={(e) =>
                setCategory((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              multiline
            />

            <div className='flex flex-col gap-3'>
              <Text
                text={'Select Brand'}
                font={'font-medium'}
                className='text-middle'
              />

              <RadioGroup
                options={brands || []}
                value={category.brands.map((brand) => brand._id)}
                onChange={(selectedIds) => {
                  const selectedBrands = brands.filter((brand) =>
                    selectedIds.includes(brand._id)
                  );
                  setCategory((prev) => ({
                    ...prev,
                    brands: selectedBrands,
                  }));
                }}
                multiple
                getOptionValue={(brand) => brand._id}
                getOptionLabel={(brand) => brand.brand}
              />
            </div>

            <div className='flex flex-col gap-3'>
              <Text
                text={'Select Attributes'}
                font={'font-medium'}
                className='text-middle'
              />

              <RadioGroup
                options={attributes || []}
                value={
                  category.attributes?.map((attribute) => attribute._id) || []
                }
                onChange={(selectedIds) => {
                  const selectedAttributes = attributes.filter((attr) =>
                    selectedIds.includes(attr._id)
                  );
                  setCategory((prev) => ({
                    ...prev,
                    attributes: selectedAttributes,
                  }));
                }}
                multiple
                getOptionValue={(attribute) => attribute._id}
                getOptionLabel={(attribute) => attribute.label}
              />
            </div>

            <div className='flex items-center'>
              <Text
                text={'Show on Home Page'}
                font='font-medium'
                className='text-middle'
              />
              <Checkbox
                size='small'
                checked={category.showOnHomepage || false}
                onChange={(e) =>
                  setCategory({
                    ...category,
                    showOnHomepage: e.target.checked,
                  })
                }
              />
            </div>

            <div className='flex justify-center gap-5 mt-3'>
              <Button
                name='Cancel'
                icon={<CloseIcon className='text-red-500' />}
                onClick={() => navigate('/manage-categories')}
              />
              <Button
                name={id ? 'Edit Category' : 'Create Category'}
                onClick={handleSubmit}
                icon={
                  id ? (
                    <CachedIcon className='text-green-500' />
                  ) : (
                    <AddIcon className='text-blue-500' />
                  )
                }
              />
            </div>
          </Card>
        </div>

        <div className='container md:my-20 my-10 flex flex-col gap-10 items-center justify-center col-span-1'>
          <CategoryCard text={category.name} img={category.icon} />
        </div>
      </div>
    </div>
  );
};
