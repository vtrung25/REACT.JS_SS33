import { useSelector, useDispatch } from 'react-redux';
import type { Product, CartItem } from '../store/types.tsx';
import type { RootState } from '../store/index.tsx';
import { addToCart, setMessage } from '../store/index.tsx';

interface ProductItemProps {
  product: Product;
}

const ProductItem = ({ product }: ProductItemProps) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);

  const getCurrentQuantityInCart = (): number => {
    const existingItem = items.find((item: CartItem) => item.product.id === product.id);
    return existingItem ? existingItem.quantity : 0;
  };

  const handleAddToCart = () => {
    const currentQuantityInCart = getCurrentQuantityInCart();
    
    if (currentQuantityInCart + 1 > product.stock) {
      dispatch(setMessage('Số lượng sản phẩm vượt quá số lượng trong kho', 'error'));
      setTimeout(() => dispatch(setMessage('', 'info')), 3000);
      return;
    }

    dispatch(addToCart(product, 1));
    dispatch(setMessage('Thêm sản phẩm vào giỏ hàng thành công', 'success'));
    setTimeout(() => dispatch(setMessage('', 'info')), 3000);
  };

  const currentQuantityInCart = getCurrentQuantityInCart();
  const isOutOfStock = currentQuantityInCart >= product.stock;

  return (
    <div className="product-item">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="stock-info">
          Còn lại: {product.stock - currentQuantityInCart}/{product.stock}
        </p>
        <div className="product-actions">
          <button 
            onClick={handleAddToCart} 
            className="price-button"
            disabled={isOutOfStock}
            style={{ 
              opacity: isOutOfStock ? 0.5 : 1,
              cursor: isOutOfStock ? 'not-allowed' : 'pointer'
            }}
          >
            {isOutOfStock ? 'Hết hàng' : `${product.price} USD`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;