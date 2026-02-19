import * as types from '../actionTypes';

const initialState = {
  favoriteIds: []
};

const favoriteReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.ADD_TO_FAVORITES:
      return {
        ...state,
        favoriteIds: [...state.favoriteIds, action.payload]
      };

    case types.REMOVE_FROM_FAVORITES:
      return {
        ...state,
        favoriteIds: state.favoriteIds.filter(id => id !== action.payload)
      };

    case types.TOGGLE_FAVORITE:
      const isFavorite = state.favoriteIds.includes(action.payload);
      return {
        ...state,
        favoriteIds: isFavorite
          ? state.favoriteIds.filter(id => id !== action.payload)
          : [...state.favoriteIds, action.payload]
      };

    default:
      return state;
  }
};

export default favoriteReducer;
