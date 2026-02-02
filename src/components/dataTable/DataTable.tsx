import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Card } from '../card/Card';
import { Icon } from '../icon/Icon';
import { useNavigate } from 'react-router-dom';
import { FavoriteToggle } from '../favoriteToggle/FavoriteToggle';
import { DataTableProps } from './types';
import { Text } from '../text';

export const DataTable = ({
  data,
  onclick,
  columns,
  onEdit,
  onDelete,
  getImageUrl,
  layout = 'products',
  isFavorite = false,
  cursor = false,
  removeFavorite,
  children,
}: DataTableProps) => {
  const navigate = useNavigate();
  const gridClasses = {
    products: 'md:grid-cols-8',
    categories: 'md:grid-cols-6',
    brands: 'md:grid-cols-5',
    banners: 'md:grid-cols-4',
    attributes: 'md:grid-cols-4',
  };

  const gridClass = gridClasses[layout];

  return (
    <div className='flex flex-col gap-3 my-8 container'>
      <div
        className={`md:grid ${gridClass} flex md:gap-0 gap-10 items-center px-4`}
      >
        {columns.map((column, index) => (
          <Text
            key={index}
            text={column.header}
            className={`${column.className || ''} font-bold`}
          />
        ))}
      </div>

      {data &&
        data.map((item) => {
          const imageUrl = getImageUrl ? getImageUrl(item) : null;

          return (
            <Card
              key={item._id}
              className={`hover:shadow-md transition-all duration-300 border border-blue-100 ${
                cursor && 'cursor-pointer'
              }`}
              py='py-2'
              onClick={
                onclick
                  ? () => {
                      navigate(`/view-product/${item._id}`);
                      onclick(item._id);
                    }
                  : undefined
              }
            >
              <div
                className={`md:grid ${gridClass} flex md:gap-0 justify-between items-center h-12`}
              >
                {columns.map((column, index) => (
                  <div
                    key={index}
                    className={`${column.className || ''} flex justify-start `}
                  >
                    {column.key === 'image' && imageUrl ? (
                      <Icon
                        img={imageUrl}
                        size={'2xl'}
                        className={`object-contain`}
                      />
                    ) : column.key === 'category' ? (
                      <Text
                        text={item.category
                          .map((categ) => categ.name || categ)
                          .join(', ')}
                        className='capitalize text-middle'
                        size='text-sm'
                        font='font-medium'
                      />
                    ) : column.key !== 'image' ? (
                      <Text
                        text={item[column.key]}
                        className='capitalize text-middle'
                        size='text-sm'
                        font='font-medium'
                      />
                    ) : null}
                  </div>
                ))}
                <div
                  className='flex md:justify-end justify-center gap-5 md:col-span-1'
                  onClick={(e) => e.stopPropagation()}
                >
                  {isFavorite && (
                    <FavoriteToggle
                      size='medium'
                      onChange={() => removeFavorite(item)}
                      checked
                    />
                  )}
                  {onEdit && (
                    <EditIcon
                      className='cursor-pointer'
                      onClick={() =>
                        onEdit(
                          layout === 'products' || layout === 'categories'
                            ? item._id
                            : item
                        )
                      }
                    />
                  )}

                  {onDelete && (
                    <DeleteIcon
                      className='cursor-pointer'
                      onClick={() => onDelete(item._id)}
                    />
                  )}
                </div>
                {children}
              </div>
            </Card>
          );
        })}
    </div>
  );
};
