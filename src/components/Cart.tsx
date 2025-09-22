import { useSelector } from 'react-redux';
import CartItemComponent from './CartItem';
import type { RootState } from '../store/index.tsx';
import type { CartItem } from '../store/types.tsx';

const Cart = () => {
  const { items } = useSelector((state: RootState) => state.cart);
  const { message, messageType } = useSelector((state: RootState) => state.messages);

  const totalPrice = items.reduce((total: number, item: CartItem) => {
    return total + (item.product.price * item.quantity);
  }, 0);

  const totalQuantity = items.reduce((total: number, item: CartItem) => {
    return total + item.quantity;
  }, 0);

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="cart-container">
      <h2 className="section-title">Your Cart</h2>
      
      {items.length === 0 ? (
        <div className="empty-cart-message">
          <p>Empty product in your cart</p>
        </div>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item: CartItem, index: number) => (
                <CartItemComponent
                  key={item.id}
                  item={item}
                  index={index}
                />
              ))}
            </tbody>
          </table>
          
          <div className="cart-summary">
            <div className="summary-left">
              <p>Tổng số mặt hàng: <strong>{items.length}</strong></p>
              <p>Tổng số lượng: <strong>{totalQuantity}</strong></p>
            </div>
            <div className="summary-right">
              <div className="total-price">Tổng tiền: {formatPrice(totalPrice)}</div>
            </div>
          </div>
        </>
      )}
      
      {message && (
        <div className={`message ${messageType === 'success' ? 'success-message' : messageType === 'error' ? 'error-message' : 'info-message'}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default Cart;