import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import { properties } from '../data/properties';
import { toggleFavorite } from '../redux/actions';
import { 
  MapPin, Bed, Bath, Maximize, Star, Heart, Share2, 
  Wifi, Car, Shield, Coffee, Wind, Tv, User, CheckCircle
} from 'lucide-react';

const PropertyDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const property = properties.find(p => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const favoriteIds = useSelector(state => state.favorites.favoriteIds);
  const isFavorite = favoriteIds.includes(parseInt(id));

  if (!property) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">العقار غير موجود</h2>
          <Link to="/" className="text-blue-600 hover:underline">العودة للرئيسية</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const amenityIcons = {
    'واي فاي': Wifi,
    'موقف سيارات': Car,
    'أمن وحراسة': Shield,
    'مكيفات': Wind,
    'تلفزيون': Tv
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-blue-600">الرئيسية</Link>
          <span>/</span>
          <Link to="/search" className="hover:text-blue-600">العقارات</Link>
          <span>/</span>
          <span className="text-gray-800">{property.title}</span>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="col-span-4 md:col-span-3">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src={property.images[selectedImage]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              {/* Action Buttons */}
              <div className="absolute top-4 left-4 flex gap-2">
                <button
                  onClick={() => dispatch(toggleFavorite(parseInt(id)))}
                  className="bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all shadow-lg"
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
                </button>
                <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all shadow-lg">
                  <Share2 className="h-5 w-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>
          <div className="col-span-4 md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-4">
            {property.images.slice(0, 4).map((image, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`h-[120px] rounded-xl overflow-hidden cursor-pointer border-4 transition-all ${
                  selectedImage === index ? 'border-blue-600' : 'border-transparent'
                }`}
              >
                <img
                  src={image}
                  alt={`${property.title} ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Location */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="text-right flex-1">
                  <h1 className="text-4xl font-bold text-gray-800 mb-3">{property.title}</h1>
                  <div className="flex items-center justify-end gap-2 text-gray-600">
                    <span className="text-lg">{property.location}</span>
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-6 py-4 border-y border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="text-gray-700 font-medium">{property.area} م²</span>
                  <Maximize className="h-5 w-5 text-gray-400" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-700 font-medium">{property.bathrooms} حمامات</span>
                  <Bath className="h-5 w-5 text-gray-400" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-700 font-medium">{property.bedrooms} غرف نوم</span>
                  <Bed className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 text-right">عن هذا العقار</h2>
              <p className="text-gray-600 leading-relaxed text-right text-lg">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-right">المرافق والخدمات</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, index) => {
                  const Icon = amenityIcons[amenity] || CheckCircle;
                  return (
                    <div key={index} className="flex items-center justify-end gap-3 p-3 bg-gray-50 rounded-xl">
                      <span className="text-gray-700">{amenity}</span>
                      <Icon className="h-5 w-5 text-blue-600" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Host Info */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-right">معلومات المضيف</h2>
              <div className="flex items-center justify-between">
                <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
                  تواصل مع المضيف
                </button>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">{property.host.name}</h3>
                    {property.host.verified && (
                      <p className="text-sm text-green-600 flex items-center justify-end gap-1">
                        <span>مضيف موثق</span>
                        <CheckCircle className="h-4 w-4" />
                      </p>
                    )}
                  </div>
                  <img
                    src={property.host.avatar}
                    alt={property.host.name}
                    className="w-16 h-16 rounded-full border-2 border-blue-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-elegant sticky top-24">
              <div className="text-right mb-6">
                <div className="flex items-baseline justify-end gap-2">
                  <span className="text-gray-600">/ليلة</span>
                  <span className="text-4xl font-bold text-gray-800">${property.price}</span>
                </div>
                <div className="flex items-center justify-end gap-2 mt-2">
                  <span className="text-gray-600">({property.reviews} تقييم)</span>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">{property.rating}</span>
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-right text-gray-700 font-medium mb-2">تاريخ الوصول</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-right text-gray-700 font-medium mb-2">تاريخ المغادرة</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-right text-gray-700 font-medium mb-2">عدد الضيوف</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                    <option>1 ضيف</option>
                    <option>2 ضيوف</option>
                    <option>3 ضيوف</option>
                    <option>4 ضيوف</option>
                    <option>5+ ضيوف</option>
                  </select>
                </div>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:shadow-lg transition-all mb-4">
                احجز الآن
              </button>

              <p className="text-center text-sm text-gray-500">لن يتم الخصم من حسابك الآن</p>

              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3 text-right">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">$2,500</span>
                  <span className="text-gray-600">ليالي 5 × $500</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">$125</span>
                  <span className="text-gray-600">رسوم الخدمة</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="font-bold text-xl text-gray-800">$2,625</span>
                  <span className="font-semibold text-gray-800">الإجمالي</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetails;
