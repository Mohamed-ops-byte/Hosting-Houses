import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MapPin, Bed, Bath, Maximize, Star, Heart } from 'lucide-react';
import { toggleFavorite } from '../../redux/actions';

const PropertyCard = ({ property }) => {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(state => state.favorites.favoriteIds);
  const isFavorite = favoriteIds.includes(property.id);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-elegant-lg transition-all duration-300 group">
      {/* Image Container */}
      <Link to={`/property/${property.id}`} className="relative block overflow-hidden">
        <div className="relative h-64 bg-gray-200">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Featured Badge */}
          {property.featured && (
            <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              مميز ⭐
            </div>
          )}
          
          {/* Type Badge */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
            {property.type}
          </div>
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            dispatch(toggleFavorite(property.id));
          }}
          className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all shadow-lg"
        >
          <Heart
            className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center justify-end gap-1 text-gray-500 text-sm mb-2">
          <span>{property.location}</span>
          <MapPin className="h-4 w-4" />
        </div>

        {/* Title */}
        <Link to={`/property/${property.id}`}>
          <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors text-right line-clamp-2">
            {property.title}
          </h3>
        </Link>

        {/* Features */}
        <div className="flex items-center justify-end gap-4 mb-4 text-gray-600">
          <div className="flex items-center gap-1">
            <span className="text-sm">{property.area} م²</span>
            <Maximize className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm">{property.bathrooms}</span>
            <Bath className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm">{property.bedrooms}</span>
            <Bed className="h-4 w-4" />
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-end gap-2 mb-4">
          <span className="text-sm text-gray-600">({property.reviews} تقييم)</span>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-800">{property.rating}</span>
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <Link
            to={`/property/${property.id}`}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
          >
            عرض التفاصيل
          </Link>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-800">
              ${property.price}
              <span className="text-sm font-normal text-gray-500 mr-1">/ليلة</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
