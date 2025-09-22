import { useSelector } from 'react-redux';
import ProductItem from './ProductItem';
import type { RootState } from '../store/index.tsx';
import type { Product } from '../store/types.tsx';

const ProductList = () => {
  const { products } = useSelector((state: RootState) => state.products);

  return (
    <div className="product-list-container">
      <h2 className="section-title">List Products</h2>
      <div className="product-list">
        {products.map((product: Product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;