import * as types from '../actionTypes';

const initialState = {
  all: [],
  loading: false,
  error: null
};

const bookingReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.SET_BOOKINGS:
      return {
        ...state,
        all: action.payload,
        loading: false,
        error: null
      };

    case types.ADD_BOOKING:
      return {
        ...state,
        all: [...state.all, action.payload]
      };

    case types.UPDATE_BOOKING:
      return {
        ...state,
        all: state.all.map(booking =>
          booking.id === action.payload.id
            ? { ...booking, ...action.payload.booking }
            : booking
        )
      };

    case types.DELETE_BOOKING:
      return {
        ...state,
        all: state.all.filter(booking => booking.id !== action.payload)
      };

    default:
      return state;
  }
};

export default bookingReducer;
