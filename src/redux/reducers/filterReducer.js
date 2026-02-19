import * as types from '../actionTypes';

const initialState = {
  priceMin: 0,
  priceMax: 5000,
  bedrooms: '',
  type: '',
  city: '',
  searchQuery: ''
};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.SET_FILTERS:
      return {
        ...state,
        ...action.payload
      };

    case types.RESET_FILTERS:
      return initialState;

    case types.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload
      };

    default:
      return state;
  }
};

export default filterReducer;
