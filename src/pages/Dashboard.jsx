import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import { 
  Home, BarChart3, Calendar, MessageSquare, Settings, 
  User, DollarSign, TrendingUp, Eye, Heart, Plus,
  Edit, Trash2, CheckCircle, Clock, XCircle
} from 'lucide-react';
import { properties } from '../data/properties';

const Dashboard = () => {
  const location = useLocation();
  const currentPath = location.pathname.split('/').pop();

  const menuItems = [
    { id: 'overview', label: 'نظرة عامة', icon: BarChart3, path: '/dashboard' },
    { id: 'properties', label: 'عقاراتي', icon: Home, path: '/dashboard/properties' },
    { id: 'bookings', label: 'الحجوزات', icon: Calendar, path: '/dashboard/bookings' },
    { id: 'messages', label: 'الرسائل', icon: MessageSquare, path: '/dashboard/messages' },
    { id: 'earnings', label: 'الأرباح', icon: DollarSign, path: '/dashboard/earnings' },
    { id: 'settings', label: 'الإعدادات', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-md sticky top-24">
              {/* User Profile */}
              <div className="text-center mb-6 pb-6 border-b border-gray-200">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="User"
                  className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-blue-600"
                />
                <h3 className="font-bold text-gray-800 text-lg">أحمد محمد</h3>
                <p className="text-sm text-gray-600">مضيف موثق</p>
              </div>

              {/* Menu */}
              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path || 
                                  (item.path === '/dashboard' && location.pathname === '/dashboard');
                  
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={`flex items-center justify-end gap-3 px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="font-medium">{item.label}</span>
                      <Icon className="h-5 w-5" />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Routes>
              <Route index element={<OverviewSection />} />
              <Route path="properties" element={<PropertiesSection />} />
              <Route path="bookings" element={<BookingsSection />} />
              <Route path="messages" element={<MessagesSection />} />
              <Route path="earnings" element={<EarningsSection />} />
              <Route path="settings" element={<SettingsSection />} />
            </Routes>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

// Overview Section
const OverviewSection = () => {
  const stats = [
    { label: 'إجمالي العقارات', value: '12', icon: Home, color: 'from-blue-500 to-blue-600', change: '+2' },
    { label: 'الحجوزات النشطة', value: '8', icon: Calendar, color: 'from-green-500 to-green-600', change: '+3' },
    { label: 'الأرباح هذا الشهر', value: '$12,450', icon: DollarSign, color: 'from-purple-500 to-purple-600', change: '+15%' },
    { label: 'معدل الإشغال', value: '85%', icon: TrendingUp, color: 'from-orange-500 to-orange-600', change: '+5%' },
  ];

  const recentBookings = [
    { id: 1, property: 'فيلا فاخرة بإطلالة على البحر', guest: 'محمد أحمد', date: '2026-02-25', status: 'confirmed' },
    { id: 2, property: 'شقة عصرية في وسط المدينة', guest: 'سارة علي', date: '2026-02-28', status: 'pending' },
    { id: 3, property: 'قصر ملكي مع حديقة', guest: 'خالد محمود', date: '2026-03-05', status: 'confirmed' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-right">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">نظرة عامة</h1>
        <p className="text-gray-600">مرحباً بك في لوحة التحكم</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-elegant transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="text-right flex-1">
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                  <p className="text-green-600 text-sm mt-2">{stat.change}</p>
                </div>
                <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <Link to="/dashboard/bookings" className="text-blue-600 hover:underline">
            عرض الكل
          </Link>
          <h2 className="text-2xl font-bold text-gray-800">آخر الحجوزات</h2>
        </div>

        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  booking.status === 'confirmed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {booking.status === 'confirmed' ? 'مؤكد' : 'قيد المراجعة'}
                </span>
                <span className="text-gray-600 text-sm">{booking.date}</span>
              </div>
              <div className="text-right">
                <h4 className="font-semibold text-gray-800">{booking.property}</h4>
                <p className="text-sm text-gray-600">{booking.guest}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Properties Section
const PropertiesSection = () => {
  const myProperties = properties.slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-medium">
          <Plus className="h-5 w-5" />
          <span>إضافة عقار جديد</span>
        </button>
        <div className="text-right">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">عقاراتي</h1>
          <p className="text-gray-600">{myProperties.length} عقار نشط</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {myProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-elegant transition-shadow">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
              <div className="md:col-span-1">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-32 object-cover rounded-xl"
                />
              </div>
              <div className="md:col-span-2 text-right">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{property.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{property.location}</p>
                <div className="flex items-center justify-end gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <span>{property.reviews}</span>
                    <Eye className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-1">
                    <span>4.8</span>
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  </span>
                </div>
              </div>
              <div className="md:col-span-1 flex flex-col items-end justify-between">
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-800">${property.price}</p>
                  <p className="text-sm text-gray-600">في الليلة</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:border-red-600 hover:text-red-600 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Bookings Section
const BookingsSection = () => {
  return (
    <div className="space-y-6">
      <div className="text-right">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">الحجوزات</h1>
        <p className="text-gray-600">إدارة جميع حجوزاتك</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="text-center py-16">
          <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">قريباً</h3>
          <p className="text-gray-600">سيتم إضافة إدارة الحجوزات قريباً</p>
        </div>
      </div>
    </div>
  );
};

// Messages Section
const MessagesSection = () => {
  return (
    <div className="space-y-6">
      <div className="text-right">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">الرسائل</h1>
        <p className="text-gray-600">تواصل مع الضيوف</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="text-center py-16">
          <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">قريباً</h3>
          <p className="text-gray-600">سيتم إضافة نظام المراسلة قريباً</p>
        </div>
      </div>
    </div>
  );
};

// Earnings Section
const EarningsSection = () => {
  return (
    <div className="space-y-6">
      <div className="text-right">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">الأرباح</h1>
        <p className="text-gray-600">تتبع أرباحك وإيراداتك</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-gray-600 mb-2">إجمالي الأرباح</p>
          <h3 className="text-3xl font-bold text-gray-800">$45,280</h3>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-gray-600 mb-2">هذا الشهر</p>
          <h3 className="text-3xl font-bold text-gray-800">$12,450</h3>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-gray-600 mb-2">متوسط الليلة</p>
          <h3 className="text-3xl font-bold text-gray-800">$1,240</h3>
        </div>
      </div>
    </div>
  );
};

// Settings Section
const SettingsSection = () => {
  return (
    <div className="space-y-6">
      <div className="text-right">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">الإعدادات</h1>
        <p className="text-gray-600">إدارة حسابك وإعداداتك</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="text-center py-16">
          <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">قريباً</h3>
          <p className="text-gray-600">سيتم إضافة صفحة الإعدادات قريباً</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
