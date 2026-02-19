import { categories } from '../../data/properties';

const Categories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">تصفح حسب النوع</h2>
          <p className="text-gray-600 text-lg">اختر نوع العقار الذي يناسبك</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              className="group bg-gradient-to-br from-gray-50 to-gray-100 hover:from-blue-50 hover:to-purple-50 rounded-2xl p-6 transition-all duration-300 hover:shadow-elegant border border-gray-200 hover:border-blue-300"
            >
              <div className="text-center">
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} عقار</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
