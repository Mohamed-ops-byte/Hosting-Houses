import { Link } from 'react-router-dom';
import { Home, Search, User, Menu, Heart, MapPin } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 space-x-reverse">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Home className="h-6 w-6 text-white" />
            </div>
            <div className="text-right">
              <h1 className="text-2xl font-bold text-gray-800">استضافة البيوت</h1>
              <p className="text-xs text-gray-500">House Hosting</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              الرئيسية
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              استكشف
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              لوحة التحكم
            </Link>
            <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Heart className="h-5 w-5" />
              <span>المفضلة</span>
            </button>
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-medium">
              أضف عقارك
            </button>
            <button className="p-2.5 border border-gray-300 rounded-lg hover:border-blue-600 transition-colors">
              <User className="h-5 w-5 text-gray-700" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6 text-gray-700" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-3">
              <Link to="/" className="py-2 text-gray-700 hover:text-blue-600 transition-colors">
                الرئيسية
              </Link>
              <Link to="/search" className="py-2 text-gray-700 hover:text-blue-600 transition-colors">
                استكشف
              </Link>
              <Link to="/dashboard" className="py-2 text-gray-700 hover:text-blue-600 transition-colors">
                لوحة التحكم
              </Link>
              <button className="py-2 text-right text-gray-700 hover:text-blue-600 transition-colors">
                المفضلة
              </button>
              <button className="mt-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
                أضف عقارك
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
