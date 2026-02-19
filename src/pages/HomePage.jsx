import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import PropertyGrid from '../components/property/PropertyGrid';
import { properties } from '../data/properties';
import { setProperties, setFeaturedProperties } from '../redux/actions';
import { Sparkles, TrendingUp, Award } from 'lucide-react';

const HomePage = () => {
  const dispatch = useDispatch();
  const featuredProperties = useSelector(state => state.properties.featured);

  useEffect(() => {
    // تحميل العقارات في Redux Store
    dispatch(setProperties(properties));
    dispatch(setFeaturedProperties(properties.filter(p => p.featured)));
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <Hero />

      {/* Categories Section */}
      <Categories />

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-100 to-orange-100 px-4 py-2 rounded-full mb-4">
              <Sparkles className="h-5 w-5 text-orange-500" />
              <span className="text-orange-600 font-semibold">عقارات مميزة</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">أفضل العقارات في الأقصر وقنا</h2>
            <p className="text-gray-600 text-lg">تم اختيارها بعناية لتوفير أفضل تجربة سياحية وسكنية</p>
          </div>
          <PropertyGrid properties={featuredProperties} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">لماذا تختارنا؟</h2>
            <p className="text-gray-600 text-lg">نوفر لك أفضل تجربة في البحث عن عقارك المثالي</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">أسعار تنافسية</h3>
              <p className="text-gray-600 leading-relaxed">
                نضمن لك أفضل الأسعار في السوق مع عروض حصرية وخصومات مميزة على مدار العام
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-teal-50 border border-green-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">جودة عالية</h3>
              <p className="text-gray-600 leading-relaxed">
                جميع العقارات معتمدة ومفحوصة من قبل فريقنا لضمان أعلى معايير الجودة والراحة
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 border border-orange-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl mb-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">خدمة متميزة</h3>
              <p className="text-gray-600 leading-relaxed">
                فريق دعم متاح 24/7 لمساعدتك في كل خطوة من رحلة البحث عن بيتك المثالي
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            هل لديك عقار تريد تأجيره؟
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف المستضيفين الذين يحققون دخلاً إضافياً من خلال منصتنا
          </p>
          <button className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:shadow-2xl transition-all">
            ابدأ الآن - مجاناً
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
