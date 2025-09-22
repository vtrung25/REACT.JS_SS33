import type { 
  CartItem, 
  Product 
} from '../types';

const CART_STORAGE_KEY = 'shopping_cart_items';

const saveCartToLocalStorage = (items: CartItem[]): void => {
  try {
    const serializedItems = JSON.stringify(items);
    localStorage.setItem(CART_STORAGE_KEY, serializedItems);
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

const loadCartFromLocalStorage = (): CartItem[] => {
  try {
    const serializedItems = localStorage.getItem(CART_STORAGE_KEY);
    if (serializedItems === null) {
      return [];
    }
    return JSON.parse(serializedItems);
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
    return [];
  }
};

export const ADD_TO_CART = 'ADD_TO_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const CLEAR_CART = 'CLEAR_CART';
export const LOAD_CART = 'LOAD_CART';

export interface AddToCartAction {
  type: typeof ADD_TO_CART;
  payload: { product: Product; quantity: number };
}

export interface UpdateQuantityAction {
  type: typeof UPDATE_QUANTITY;
  payload: { id: number; quantity: number };
}

export interface RemoveItemAction {
  type: typeof REMOVE_ITEM;
  payload: { id: number };
}

export interface ClearCartAction {
  type: typeof CLEAR_CART;
}

export interface LoadCartAction {
  type: typeof LOAD_CART;
}

export type CartActionTypes = 
  | AddToCartAction 
  | UpdateQuantityAction 
  | RemoveItemAction 
  | ClearCartAction
  | LoadCartAction;

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: []
};

const getTotalQuantityInCart = (items: CartItem[], productId: number): number => {
  const existingItem = items.find(item => item.product.id === productId);
  return existingItem ? existingItem.quantity : 0;
};

export const cartReducer = (
  state = initialState, 
  action: CartActionTypes
): CartState => {
  let newItems: CartItem[];
  
  switch (action.type) {
    case LOAD_CART: {
      const savedItems = loadCartFromLocalStorage();
      return {
        ...state,
        items: savedItems
      };
    }
    
    case ADD_TO_CART: {
      const { product, quantity } = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id);
      
      const validQuantity = quantity < 1 ? 1 : quantity;
      
      const currentQuantityInCart = getTotalQuantityInCart(state.items, product.id);
      const totalQuantityAfterAdd = currentQuantityInCart + validQuantity;
      
      if (totalQuantityAfterAdd > product.stock) {
        return state;
      }
      
      if (existingItem) {
        newItems = state.items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + validQuantity }
            : item
        );
      } else {
        const newItem = {
          id: Date.now(),
          product,
          quantity: validQuantity
        };
        newItems = [...state.items, newItem];
      }
      saveCartToLocalStorage(newItems);
      
      return {
        ...state,
        items: newItems
      };
    }
    
    case UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      
      const validQuantity = quantity < 1 ? 1 : quantity;
      
      newItems = state.items.map(item =>
        item.id === id ? { ...item, quantity: validQuantity } : item
      );
      
      saveCartToLocalStorage(newItems);
      
      return {
        ...state,
        items: newItems
      };
    }
    
    case REMOVE_ITEM: {
      const { id } = action.payload;
      newItems = state.items.filter(item => item.id !== id);
      
      saveCartToLocalStorage(newItems);
      
      return {
        ...state,
        items: newItems
      };
    }
    
    case CLEAR_CART: {
      saveCartToLocalStorage([]);
      
      return {
        ...state,
        items: []
      };
    }
    
    default:
      return state;
  }
};

export default cartReducer;