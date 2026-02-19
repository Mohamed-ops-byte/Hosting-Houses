# Redux Implementation Guide

## 📦 البنية

```
src/redux/
├── actionTypes.js          # تعريف أنواع الـ Actions
├── actions.js              # Action Creators
├── store.js                # Redux Store
└── reducers/
    ├── index.js            # Root Reducer (combineReducers)
    ├── propertyReducer.js  # إدارة العقارات
    ├── filterReducer.js    # إدارة الفلاتر
    ├── favoriteReducer.js  # إدارة المفضلات
    ├── bookingReducer.js   # إدارة الحجوزات
    └── userReducer.js      # إدارة المستخدم
```

## 🎯 State Structure

```javascript
{
  properties: {
    all: [],         // جميع العقارات
    featured: [],    // العقارات المميزة
    loading: false,
    error: null
  },
  filters: {
    priceMin: 0,
    priceMax: 5000,
    bedrooms: '',
    type: '',
    city: '',
    searchQuery: ''
  },
  favorites: {
    favoriteIds: []  // IDs للعقارات المفضلة
  },
  bookings: {
    all: [],
    loading: false,
    error: null
  },
  user: {
    currentUser: null,
    isAuthenticated: false,
    loading: false,
    error: null
  }
}
```

## 🔧 استخدام Redux

### 1. استيراد في المكونات

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { setProperties, toggleFavorite } from '../redux/actions';
```

### 2. قراءة البيانات (useSelector)

```javascript
const properties = useSelector(state => state.properties.all);
const favoriteIds = useSelector(state => state.favorites.favoriteIds);
const filters = useSelector(state => state.filters);
```

### 3. تحديث البيانات (useDispatch)

```javascript
const dispatch = useDispatch();

// إضافة عقار
dispatch(addProperty(newProperty));

// تحديث الفلاتر
dispatch(setFilters({ city: 'الأقصر' }));

// إضافة/إزالة من المفضلة
dispatch(toggleFavorite(propertyId));
```

## 📋 Actions المتاحة

### Property Actions
- `setProperties(properties)` - تحميل جميع العقارات
- `addProperty(property)` - إضافة عقار جديد
- `updateProperty(id, property)` - تحديث عقار
- `deleteProperty(id)` - حذف عقار
- `setFeaturedProperties(properties)` - تحديد العقارات المميزة

### Filter Actions
- `setFilters(filters)` - تحديث الفلاتر
- `resetFilters()` - إعادة تعيين الفلاتر
- `setSearchQuery(query)` - تحديث نص البحث

### Favorite Actions
- `addToFavorites(propertyId)` - إضافة للمفضلة
- `removeFromFavorites(propertyId)` - إزالة من المفضلة
- `toggleFavorite(propertyId)` - إضافة/إزالة (toggle)

### Booking Actions
- `addBooking(booking)` - إضافة حجز
- `updateBooking(id, booking)` - تحديث حجز
- `deleteBooking(id)` - حذف حجز
- `setBookings(bookings)` - تحميل جميع الحجوزات

### User Actions
- `setUser(user)` - تسجيل دخول المستخدم
- `logoutUser()` - تسجيل خروج
- `updateUser(userData)` - تحديث بيانات المستخدم

## 🛠️ Redux DevTools

تم تفعيل Redux DevTools للتطوير. قم بتثبيت الإضافة في المتصفح:
- [Chrome Extension](https://chrome.google.com/webstore/detail/redux-devtools)
- [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

## 💡 أمثلة الاستخدام

### مثال 1: عرض العقارات المفضلة
```javascript
import { useSelector } from 'react-redux';

const FavoritesPage = () => {
  const properties = useSelector(state => state.properties.all);
  const favoriteIds = useSelector(state => state.favorites.favoriteIds);
  
  const favoriteProperties = properties.filter(p => 
    favoriteIds.includes(p.id)
  );
  
  return (
    <div>
      {favoriteProperties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};
```

### مثال 2: فلترة العقارات
```javascript
import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../redux/actions';

const FilterPanel = () => {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.filters);
  
  const handleCityChange = (city) => {
    dispatch(setFilters({ ...filters, city }));
  };
  
  return (
    <select onChange={(e) => handleCityChange(e.target.value)}>
      <option value="">الكل</option>
      <option value="الأقصر">الأقصر</option>
      <option value="قنا">قنا</option>
    </select>
  );
};
```

### مثال 3: إضافة عقار جديد
```javascript
import { useDispatch } from 'react-redux';
import { addProperty } from '../redux/actions';

const AddPropertyForm = () => {
  const dispatch = useDispatch();
  
  const handleSubmit = (propertyData) => {
    const newProperty = {
      id: Date.now(),
      ...propertyData,
      available: true,
      featured: false
    };
    
    dispatch(addProperty(newProperty));
  };
  
  return <form onSubmit={handleSubmit}>...</form>;
};
```

## 🎓 لماذا Redux؟

✅ **إدارة حالة مركزية** - جميع البيانات في مكان واحد  
✅ **سهولة التتبع** - كل تغيير قابل للتتبع  
✅ **قابلية الصيانة** - كود منظم وسهل الصيانة  
✅ **Redux DevTools** - أدوات تطوير قوية  
✅ **مشاركة البيانات** - سهولة مشاركة البيانات بين المكونات  

## 📝 ملاحظات

- تم استخدام Redux الكلاسيكي (وليس Redux Toolkit)
- جميع الـ Actions و Reducers منفصلة ومنظمة
- يمكن إضافة Middleware مثل redux-thunk لاحقاً للـ Async Actions
- يمكن إضافة localStorage middleware للحفظ المؤقت
