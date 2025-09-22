export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  message: string;
}

export const ADD_TO_CART = 'ADD_TO_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const SET_MESSAGE = 'SET_MESSAGE';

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

export interface SetMessageAction {
  type: typeof SET_MESSAGE;
  payload: { message: string };
}

export type CartActionTypes = 
  | AddToCartAction 
  | UpdateQuantityAction 
  | RemoveItemAction 
  | SetMessageAction;