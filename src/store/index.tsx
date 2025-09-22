import type { Product } from './types.tsx';
import {
  ADD_TO_CART,
  UPDATE_QUANTITY,
  REMOVE_ITEM,
  CLEAR_CART,
  LOAD_CART,
  SET_MESSAGE,
  CLEAR_MESSAGE,
  SET_ERROR,
  CLEAR_ERROR,
  LOAD_PRODUCTS,
  SET_PRODUCTS
} from './reducers/index.tsx';

export const addToCart = (product: Product, quantity: number = 1) => ({
  type: ADD_TO_CART,
  payload: { product, quantity }
} as const);

export const updateQuantity = (id: number, quantity: number) => ({
  type: UPDATE_QUANTITY,
  payload: { id, quantity }
} as const);

export const removeItem = (id: number) => ({
  type: REMOVE_ITEM,
  payload: { id }
} as const);

export const clearCart = () => ({
  type: CLEAR_CART
} as const);

export const loadCart = () => ({
  type: LOAD_CART
} as const);

export const setMessage = (message: string, messageType: 'success' | 'error' | 'info' = 'info') => ({
  type: SET_MESSAGE,
  payload: { message, messageType }
} as const);

export const clearMessage = () => ({
  type: CLEAR_MESSAGE
} as const);

export const setError = (error: string) => ({
  type: SET_ERROR,
  payload: { error }
} as const);

export const clearError = () => ({
  type: CLEAR_ERROR
} as const);

export const loadProducts = () => ({
  type: LOAD_PRODUCTS
} as const);

export const setProducts = (products: Product[]) => ({
  type: SET_PRODUCTS,
  payload: { products }
} as const);

export { store } from './store.tsx';
export type { RootState, AppDispatch } from './store.tsx';