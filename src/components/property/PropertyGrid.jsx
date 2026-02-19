import PropertyCard from './PropertyCard';

const PropertyGrid = ({ properties, loading = false }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse">
            <div className="h-64 bg-gray-300" />
            <div className="p-5 space-y-3">
              <div className="h-4 bg-gray-300 rounded w-3/4" />
              <div className="h-6 bg-gray-300 rounded" />
              <div className="h-4 bg-gray-300 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🏠</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">لا توجد عقارات</h3>
        <p className="text-gray-600">لم نتمكن من العثور على عقارات تطابق بحثك</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};

export default PropertyGrid;
