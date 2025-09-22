
import { useDispatch } from 'react-redux';
import type { CartItem } from '../store/types.tsx';
import { removeItem, setMessage } from '../store/index.tsx';

interface CartItemProps {
  item: CartItem;
  index: number;
}

const CartItemComponent = ({ item, index }: CartItemProps) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    const isConfirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa "${item.product.name}" khỏi giỏ hàng không?`
    );
    
    if (isConfirmed) {
      dispatch(removeItem(item.id));
      dispatch(setMessage('Delete cart successfully', 'success'));
      
      setTimeout(() => dispatch(setMessage('', 'info')), 3000);
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const itemTotal = item.product.price * item.quantity;

  return (
    <tr className="cart-item">
      <td>{index + 1}</td>
      <td>{item.product.name}</td>
      <td>{formatPrice(item.product.price)}</td>
      <td>{item.quantity}</td>
      <td className="item-total">{formatPrice(itemTotal)}</td>
      <td>
        <button onClick={handleDelete} className="delete-btn">
          Delete
        </button>
      </td>
    </tr>
  );
};

export default CartItemComponent;