export const SET_MESSAGE = 'SET_MESSAGE';
export const CLEAR_MESSAGE = 'CLEAR_MESSAGE';
export const SET_ERROR = 'SET_ERROR';
export const CLEAR_ERROR = 'CLEAR_ERROR';

export interface SetMessageAction {
  type: typeof SET_MESSAGE;
  payload: { message: string; messageType?: 'success' | 'error' | 'info' };
}

export interface ClearMessageAction {
  type: typeof CLEAR_MESSAGE;
}

export interface SetErrorAction {
  type: typeof SET_ERROR;
  payload: { error: string };
}

export interface ClearErrorAction {
  type: typeof CLEAR_ERROR;
}

export type MessageActionTypes = 
  | SetMessageAction 
  | ClearMessageAction
  | SetErrorAction
  | ClearErrorAction;

export interface MessageState {
  message: string;
  messageType: 'success' | 'error' | 'info';
  error: string;
}

const initialState: MessageState = {
  message: '',
  messageType: 'info',
  error: ''
};

export const messageReducer = (
  state = initialState, 
  action: MessageActionTypes
): MessageState => {
  switch (action.type) {
    case SET_MESSAGE:
      return {
        ...state,
        message: action.payload.message,
        messageType: action.payload.messageType || 'info',
        error: ''
      };
    
    case CLEAR_MESSAGE:
      return {
        ...state,
        message: ''
      };
    
    case SET_ERROR:
      return {
        ...state,
        error: action.payload.error,
        message: '' 
      };
    
    case CLEAR_ERROR:
      return {
        ...state,
        error: ''
      };
    
    default:
      return state;
  }
};

export default messageReducer;