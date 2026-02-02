import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/cartContext/useCart';

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -2px;
  }
`;

export const CartWidget = () => {
  const { totalQuantity } = useCart();
  const navigate = useNavigate();
  return (
    <IconButton onClick={() => navigate('/cart')}>
      <ShoppingCartIcon fontSize='medium' className='text-black' />
      <CartBadge
        badgeContent={totalQuantity}
        color='secondary'
        overlap='circular'
      />
    </IconButton>
  );
};
