import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import { Card } from '../../../components/card';
import { Text } from '../../../components/text';

export const OrdersCard = ({ orders }) => {
  return (
    <Card
      px='px-10'
      className={'border max-h-[350px] overflow-y-auto hide-scrollbar'}
    >
      <div className='flex w-full border-b pb-4'>
        <div className='flex items-center gap-3'>
          <div className='bg-blue-50 rounded-lg p-2.5'>
            <ShoppingBasketIcon className='text-blue-500 w-5 h-5' />
          </div>
          <div className='flex items-end gap-1'>
            <Text text={'Orders'} size='text-lg' font='font-semibold' />
            <Text
              text={`(${orders.length} total)`}
              size='text-sm'
              font='font-medium'
              className='text-grey-text'
            />
          </div>
        </div>
      </div>

      {orders && orders.length > 0 ? (
        <div className='space-y-4'>
          {orders.map((order, index) => {
            const createdAt = order.createdAt;
            const formatted = new Date(createdAt).toLocaleString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });
            return (
              <div
                key={order._id}
                className='bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors'
              >
                <div className='flex justify-between items-center mb-3'>
                  <Text
                    text={`Order #${index + 1}`}
                    font='font-semibold'
                    className='text-gray-800'
                  />
                  <Text
                    text={formatted}
                    size='text-sm'
                    className='text-gray-500'
                  />
                </div>
                <div className='flex flex-col gap-2.5'>
                  {order.products.length > 0 &&
                    order.products.map((prod, index) => {
                      const price = prod.quantity * prod.price;
                      return (
                        <div
                          key={index}
                          className='flex items-center justify-between gap-3 bg-white rounded-md px-3 py-2.5 border border-gray-100 hover:shadow-sm transition-shadow'
                        >
                          <div className='flex flex-col min-w-0 flex-1'>
                            <Text font='font-medium' className='capitalize'>
                              {prod.brand.brand} {prod.title}{' '}
                              <span className='text-sm font-medium text-dark-gray lowercase'>
                                (x{prod.quantity})
                              </span>
                            </Text>

                            <div className='flex items-center gap-1'>
                              {prod?.variant && (
                                <Text
                                  text={prod?.variant}
                                  size='text-sm'
                                  className='text-middle capitalize'
                                />
                              )}
                              {prod?.option && (
                                <Text
                                  text={prod?.option}
                                  size='text-sm'
                                  className='text-middle capitalize'
                                />
                              )}
                            </div>
                          </div>
                          <Text
                            text={`${price}€`}
                            font='font-semibold'
                            className='text-blue-600 whitespace-nowrap'
                          />
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center py-12'>
          <div className='bg-gray-100 rounded-full p-4 mb-3'>
            <ShoppingBasketIcon className='text-gray-400 w-8 h-8' />
          </div>
          <Text
            text={'No orders yet'}
            size='text-base'
            font='font-medium'
            className='text-gray-500'
          />
        </div>
      )}
    </Card>
  );
};
