import { Text } from '../../../components/text';
import { Button } from '../../../components/button';
import { useCart } from '../../../context/cartContext/useCart';
import { CartProduct } from './CartProduct';
import { Image } from '../../../components/image';
import { Spinner } from '../../../components/spinner';

export const Cart = () => {
  const {
    cartProds,
    isLoading,
    error,
    subtotal,
    handleCheckout,
    handleClearcart,
    handleAddCart,
    removeOneFromCart,
    handleDeleteCart,
  } = useCart();
  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Spinner />
      </div>
    );
  }

  return (
    <div className='container mt-10 mb-16 grid md:grid-cols-2 grid-cols-1 md:gap-12 gap-9'>
      {cartProds.products && cartProds.products.length > 0 ? (
        <div className='flex flex-col gap-1'>
          <div className='flex flex-col gap-5'>
            <div className='flex items-center justify-between'>
              <Text
                text={'Shopping Cart'}
                className='leading-6'
                size='text-3xl'
                font='font-medium'
              />
              <Button name={'Clear Cart'} onClick={handleClearcart} />
            </div>
            {error && (
              <Text
                text={error}
                font={'font-serif'}
                size='text-sm'
                className='text-red-600 flex justify-center'
              />
            )}
          </div>
          {cartProds.products.map((product) => (
            <CartProduct
              key={product._id}
              product={product}
              handleAddCart={handleAddCart}
              handleDeleteCart={handleDeleteCart}
              removeOneFromCart={removeOneFromCart}
            />
          ))}
        </div>
      ) : (
        <div className='flex flex-col w-full items-center justify-center gap-3'>
          <Image img={'/img/empty-cart.png'} className={'w-1/2'} />
          <Text
            text={'No products in cart...'}
            size='text-xl'
            font={'font-medium'}
          />
        </div>
      )}

      <div className='flex flex-col h-max py-14 px-16 justify-between border border-dark-gray rounded-xl md:gap-10 gap-5'>
        <Text
          text={'Order Summary'}
          className='leading-4'
          size='text-xl'
          font={'font-bold'}
        />
        <div className='flex items-center justify-between'>
          <Text text={'Subtotal'} font={'font-medium'} />
          <Text text={`€${subtotal}`} font={'font-medium'} />
        </div>
        <Button
          name={'Checkout'}
          fullWidth
          bgColor='black'
          color='white'
          onClick={() => handleCheckout()}
        />
      </div>
    </div>
  );
};
