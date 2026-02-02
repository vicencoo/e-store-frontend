import { createContext, useEffect, useState } from 'react';
import { axios } from '../../api';

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartProds, setCartProds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalQuantity, setTotalQuantity] = useState(null);

  const getCart = async () => {
    try {
      const res = await axios.get('/cart');
      const cart = res.data || { products: [] };
      setCartProds(cart);
      setTotalQuantity(
        (cart.products || []).reduce((sum, i) => sum + i?.quantity, 0)
      );
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to get the cart');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const handleDeleteCart = async (id) => {
    try {
      const res = await axios.delete(`/remove-cart/${id}`);
      if (res.data) {
        await getCart();
        setError(null);
      }
    } catch (err) {
      setError(err?.response?.data?.message || `Failed to clear the cart!`);
    }
  };

  const removeOneFromCart = async (id) => {
    try {
      const res = await axios.post(`/remove-one-from-cart`, { id });
      if (res.data) {
        setError(null);
        await getCart();
      }
    } catch (err) {
      setError(err?.response?.data?.message || `Can't remove from cart`);
    }
  };

  const handleAddCart = async (variantId, productId, optionId, brand) => {
    try {
      const data = {
        variantId,
        productId,
        optionId,
        brand,
      };

      await axios.post('/add-cart', data);
      setError(null);
      await getCart();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message);
    }
  };

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const checkoutItems = cartProds.products.map((prod) => ({
        title: prod.title,
        brand: prod.brand.brand,
        option: prod.option,
        price: prod.price,
        variant: prod.variant,
        variantId: prod.variantId,
        quantity: prod.quantity,
      }));
      const res = await axios.post('/checkout', {
        items: checkoutItems,
      });

      if (res.data.url) {
        window.location.href = res.data.url;
      } else {
        return console.error('No url provided.');
      }
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to initiate checkout');
    } finally {
      setIsLoading(false);
    }
  };

  const subtotal =
    cartProds?.products?.reduce((acc, prod) => {
      const qty = prod?.quantity || 1;
      const unitPrice =
        prod?.price ||
        prod?.variant?.discountPrice ||
        prod?.variant?.price ||
        prod?.option?.relatedPrice;
      return acc + unitPrice * qty;
    }, 0) || 0;

  const handleClearcart = async () => {
    try {
      await axios.post('/clear-cart');
      await getCart();
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to clear the cart');
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartProds,
        isLoading,
        error,
        handleAddCart,
        removeOneFromCart,
        handleDeleteCart,
        totalQuantity,
        subtotal,
        handleCheckout,
        handleClearcart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
