import  { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import ProductList from './ProductList';
import Cart from './Cart';
import { loadCart } from '../store/index.tsx';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(loadCart());
  }, [dispatch]);

  return (
    <div className="shopping-cart">
      <h1 className="app-title">Shopping Cart</h1>
      <div className="app-content">
        <div className="left-section">
          <ProductList />
        </div>
        <div className="right-section">
          <Cart />
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;