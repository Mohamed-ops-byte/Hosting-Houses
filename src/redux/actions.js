import * as types from './actionTypes';

// Property Actions
export const setProperties = (properties) => ({
  type: types.SET_PROPERTIES,
  payload: properties
});

export const addProperty = (property) => ({
  type: types.ADD_PROPERTY,
  payload: property
});

export const updateProperty = (id, property) => ({
  type: types.UPDATE_PROPERTY,
  payload: { id, property }
});

export const deleteProperty = (id) => ({
  type: types.DELETE_PROPERTY,
  payload: id
});

export const setFeaturedProperties = (properties) => ({
  type: types.SET_FEATURED_PROPERTIES,
  payload: properties
});

// Filter Actions
export const setFilters = (filters) => ({
  type: types.SET_FILTERS,
  payload: filters
});

export const resetFilters = () => ({
  type: types.RESET_FILTERS
});

export const setSearchQuery = (query) => ({
  type: types.SET_SEARCH_QUERY,
  payload: query
});

// Favorites Actions
export const addToFavorites = (propertyId) => ({
  type: types.ADD_TO_FAVORITES,
  payload: propertyId
});

export const removeFromFavorites = (propertyId) => ({
  type: types.REMOVE_FROM_FAVORITES,
  payload: propertyId
});

export const toggleFavorite = (propertyId) => ({
  type: types.TOGGLE_FAVORITE,
  payload: propertyId
});

// Booking Actions
export const addBooking = (booking) => ({
  type: types.ADD_BOOKING,
  payload: booking
});

export const updateBooking = (id, booking) => ({
  type: types.UPDATE_BOOKING,
  payload: { id, booking }
});

export const deleteBooking = (id) => ({
  type: types.DELETE_BOOKING,
  payload: id
});

export const setBookings = (bookings) => ({
  type: types.SET_BOOKINGS,
  payload: bookings
});

// User Actions
export const setUser = (user) => ({
  type: types.SET_USER,
  payload: user
});

export const logoutUser = () => ({
  type: types.LOGOUT_USER
});

export const updateUser = (userData) => ({
  type: types.UPDATE_USER,
  payload: userData
});
