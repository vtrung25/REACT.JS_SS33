import { combineReducers } from 'redux';
import { productReducer } from './productReducer.tsx';
import { cartReducer } from './cartReducer.tsx';
import { messageReducer } from './messageReducer.tsx';

export const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
  messages: messageReducer
});

export { productReducer } from './productReducer.tsx';
export { cartReducer } from './cartReducer.tsx';
export { messageReducer } from './messageReducer.tsx';

export {
  LOAD_PRODUCTS,
  SET_PRODUCTS
} from './productReducer.tsx';

export {
  ADD_TO_CART,
  UPDATE_QUANTITY,
  REMOVE_ITEM,
  CLEAR_CART,
  LOAD_CART
} from './cartReducer.tsx';

export {
  SET_MESSAGE,
  CLEAR_MESSAGE,
  SET_ERROR,
  CLEAR_ERROR
} from './messageReducer.tsx';

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;