import * as types from '../actionTypes';

const initialState = {
  currentUser: null,
  isAuthenticated: false,
  loading: false,
  error: null
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.SET_USER:
      return {
        ...state,
        currentUser: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null
      };

    case types.LOGOUT_USER:
      return {
        ...state,
        currentUser: null,
        isAuthenticated: false
      };

    case types.UPDATE_USER:
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          ...action.payload
        }
      };

    default:
      return state;
  }
};

export default userReducer;
