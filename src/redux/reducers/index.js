import { combineReducers } from 'redux';
import propertyReducer from './propertyReducer';
import filterReducer from './filterReducer';
import favoriteReducer from './favoriteReducer';
import bookingReducer from './bookingReducer';
import userReducer from './userReducer';

const rootReducer = combineReducers({
  properties: propertyReducer,
  filters: filterReducer,
  favorites: favoriteReducer,
  bookings: bookingReducer,
  user: userReducer
});

export default rootReducer;
