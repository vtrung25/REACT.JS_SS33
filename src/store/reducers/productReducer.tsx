import type { Product } from '../types';

export const LOAD_PRODUCTS = 'LOAD_PRODUCTS';
export const SET_PRODUCTS = 'SET_PRODUCTS';

export interface LoadProductsAction {
  type: typeof LOAD_PRODUCTS;
}

export interface SetProductsAction {
  type: typeof SET_PRODUCTS;
  payload: { products: Product[] };
}

export type ProductActionTypes = LoadProductsAction | SetProductsAction;

export interface ProductState {
  products: Product[];
  loading: boolean;
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Pizza',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!',
    price: 30,
    image: 'https://img.dominos.vn/cach-nuong-pizza-chuan-0.jpg',
    stock: 10
  },
  {
    id: 2,
    name: 'Hamburger', 
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!',
    price: 15,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop',
    stock: 8
  },
  {
    id: 3,
    name: 'Bread',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!', 
    price: 20,
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=200&h=200&fit=crop',
    stock: 15
  },
  {
    id: 4,
    name: 'Cake',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!',
    price: 10,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop',
    stock: 5
  }
];

const initialState: ProductState = {
  products: sampleProducts,
  loading: false
};

export const productReducer = (
  state = initialState, 
  action: ProductActionTypes
): ProductState => {
  switch (action.type) {
    case LOAD_PRODUCTS:
      return {
        ...state,
        loading: true
      };
    
    case SET_PRODUCTS:
      return {
        ...state,
        products: action.payload.products,
        loading: false
      };
    
    default:
      return state;
  }
};

export default productReducer;