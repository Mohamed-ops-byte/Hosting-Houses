import * as types from '../actionTypes';

const initialState = {
  all: [],
  featured: [],
  loading: false,
  error: null
};

const propertyReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.SET_PROPERTIES:
      return {
        ...state,
        all: action.payload,
        loading: false,
        error: null
      };

    case types.SET_FEATURED_PROPERTIES:
      return {
        ...state,
        featured: action.payload
      };

    case types.ADD_PROPERTY:
      return {
        ...state,
        all: [...state.all, action.payload]
      };

    case types.UPDATE_PROPERTY:
      return {
        ...state,
        all: state.all.map(property =>
          property.id === action.payload.id
            ? { ...property, ...action.payload.property }
            : property
        )
      };

    case types.DELETE_PROPERTY:
      return {
        ...state,
        all: state.all.filter(property => property.id !== action.payload)
      };

    default:
      return state;
  }
};

export default propertyReducer;
