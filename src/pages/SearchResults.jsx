import { useState } from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import PropertyGrid from '../components/property/PropertyGrid';
import { properties } from '../data/properties';
import { SlidersHorizontal, X } from 'lucide-react';

const SearchResults = () => {
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 5000,
    bedrooms: '',
    type: '',
    city: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredProperties = properties.filter(property => {
    if (filters.priceMin && property.price < filters.priceMin) return false;
    if (filters.priceMax && property.price > filters.priceMax) return false;
    if (filters.bedrooms && property.bedrooms !== parseInt(filters.bedrooms)) return false;
    if (filters.type && property.type !== filters.type) return false;
    if (filters.city && !property.city.includes(filters.city)) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-blue-600 transition-colors"
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span>الفلاتر</span>
          </button>

          <div className="text-right">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">استكشف العقارات</h1>
            <p className="text-gray-600">تم العثور على {filteredProperties.length} عقار</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl p-6 shadow-md sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden"
                >
                  <X className="h-6 w-6 text-gray-600" />
                </button>
                <h3 className="text-xl font-bold text-gray-800">الفلاتر</h3>
              </div>

              <div className="space-y-6">
                {/* Price Range */}
                <div className="text-right">
                  <label className="block text-gray-700 font-semibold mb-3">نطاق السعر</label>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">الحد الأدنى</label>
                      <input
                        type="number"
                        value={filters.priceMin}
                        onChange={(e) => setFilters({ ...filters, priceMin: parseInt(e.target.value) || 0 })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">الحد الأقصى</label>
                      <input
                        type="number"
                        value={filters.priceMax}
                        onChange={(e) => setFilters({ ...filters, priceMax: parseInt(e.target.value) || 5000 })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="5000"
                      />
                    </div>
                  </div>
                </div>

                {/* Property Type */}
                <div className="text-right">
                  <label className="block text-gray-700 font-semibold mb-3">نوع العقار</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="">الكل</option>
                    <option value="فيلا">فيلا</option>
                    <option value="شقة">شقة</option>
                    <option value="قصر">قصر</option>
                    <option value="شاليه">شاليه</option>
                    <option value="استوديو">استوديو</option>
                    <option value="منزل">منزل ريفي</option>
                  </select>
                </div>

                {/* Bedrooms */}
                <div className="text-right">
                  <label className="block text-gray-700 font-semibold mb-3">عدد غرف النوم</label>
                  <select
                    value={filters.bedrooms}
                    onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="">الكل</option>
                    <option value="1">1 غرفة</option>
                    <option value="2">2 غرفة</option>
                    <option value="3">3 غرف</option>
                    <option value="4">4 غرف</option>
                    <option value="5">5+ غرف</option>
                  </select>
                </div>

                {/* City */}
                <div className="text-right">
                  <label className="block text-gray-700 font-semibold mb-3">المدينة</label>
                  <select
                    value={filters.city}
                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="">الكل</option>
                    <option value="الأقصر">الأقصر</option>
                    <option value="قنا">قنا</option>
                  </select>
                </div>

                {/* Reset Button */}
                <button
                  onClick={() => setFilters({
                    priceMin: 0,
                    priceMax: 5000,
                    bedrooms: '',
                    type: '',
                    city: ''
                  })}
                  className="w-full py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  إعادة تعيين
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <PropertyGrid properties={filteredProperties} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SearchResults;
