import { Search, MapPin, Calendar } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });
  
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/search', { state: searchData });
  };

  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
          ابحث عن بيت أحلامك
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8">
          اكتشف أفضل العقارات للإيجار في الأقصر وقنا
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-elegant-lg p-2 flex flex-col md:flex-row gap-2">
            {/* Location */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors">
              <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <input
                type="text"
                placeholder="أين تريد الذهاب؟"
                className="w-full outline-none text-right"
                value={searchData.location}
                onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
              />
            </div>

            <div className="hidden md:block w-px bg-gray-200" />

            {/* Check In */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors">
              <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <input
                type="date"
                className="w-full outline-none text-right"
                value={searchData.checkIn}
                onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
              />
            </div>

            <div className="hidden md:block w-px bg-gray-200" />

            {/* Check Out */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors">
              <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <input
                type="date"
                className="w-full outline-none text-right"
                value={searchData.checkOut}
                onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium"
            >
              <span>بحث</span>
              <Search className="h-5 w-5" />
            </button>
          </div>
        </form>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-white mb-2">275+</h3>
            <p className="text-white/80">عقار متاح</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-white mb-2">3500+</h3>
            <p className="text-white/80">عميل سعيد</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-white mb-2">مدينتين</h3>
            <p className="text-white/80">الأقصر وقنا</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
