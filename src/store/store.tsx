import { createStore } from 'redux';
import { rootReducer } from './reducers/index.tsx';

export const store = createStore(rootReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;