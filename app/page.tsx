// app/page.tsx
"use client";
import { useState } from 'react';
import { ShoppingCart as LucideShoppingCart, User, LogOut, Star, Minus, Plus, ArrowLeft, Trash2 } from 'lucide-react';

// Interfaces
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string;
  category: string;
  rating: number;
  description: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  class: string;
  major: string;
  phone: string;
  profileImage: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

// Mock Data
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Roti Tawar",
    price: 8000,
    stock: 50,
    image: "🍞",
    category: "makanan",
    rating: 4.5,
    description: "Roti tawar segar untuk sarapan."
  },
  {
    id: 2,
    name: "Air Mineral",
    price: 3000,
    stock: 100,
    image: "💧",
    category: "minuman",
    rating: 4.0,
    description: "Air mineral kemasan 600ml."
  },
  {
    id: 3,
    name: "Buku Tulis",
    price: 5000,
    stock: 0,
    image: "📓",
    category: "alattulis",
    rating: 4.7,
    description: "Buku tulis 38 halaman bergaris."
  },
  {
    id: 4,
    name: "Pensil",
    price: 2000,
    stock: 30,
    image: "✏️",
    category: "alattulis",
    rating: 4.2,
    description: "Pensil 2B standar."
  },
  {
    id: 5,
    name: "Kopi Sachet",
    price: 4000,
    stock: 20,
    image: "☕",
    category: "minuman",
    rating: 4.3,
    description: "Kopi sachet rasa klasik."
  },
];

const mockUser: User = {
  id: 1,
  name: "Malik",
  email: "malik@example.com",
  class: "10 RPL 1",
  major: "Rekayasa Perangkat Lunak",
  phone: "081234567890",
  profileImage: "👤"
};

// User Navbar Component
const UserNavbar: React.FC<{
  user: User;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  cartCount: number;
  theme: 'light' | 'dark';
}> = ({ user, onLogout, onNavigate, cartCount, theme }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-10 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{user.profileImage}</div>
          <div>
            <p className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{user.name}</p>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{user.class}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className={`flex flex-col items-center ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
          >
            <span>🏠</span>
            <span className="text-xs mt-1">Beranda</span>
          </button>
          <button
            onClick={() => onNavigate('cart')}
            className={`relative flex flex-col items-center ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
          >
            <LucideShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-xs mt-1">Keranjang</span>
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className={`flex flex-col items-center ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
          >
            <User className="h-6 w-6" />
            <span className="text-xs mt-1">Profil</span>
          </button>
          <button
            onClick={onLogout}
            className="flex flex-col items-center text-red-500"
          >
            <LogOut className="h-6 w-6" />
            <span className="text-xs mt-1">Keluar</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

// Login Page
const LoginUser: React.FC<{
  onLogin: (user: User) => void;
  onNavigate: (page: string) => void;
}> = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    // Mock login
    if (email === 'malik@example.com' && password === 'password') {
      onLogin(mockUser);
    } else {
      setError('Email atau password salah!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Masuk ke Akun</h1>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold"
          >
            Masuk
          </button>
        </form>
        <p className="text-center mt-6">
          Belum punya akun?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="text-cyan-500 hover:text-cyan-600 font-semibold"
          >
            Daftar di sini
          </button>
        </p>
      </div>
    </div>
  );
};

// Register Page
const RegisterUser: React.FC<{
  onLogin: (user: User) => void;
  onNavigate: (page: string) => void;
}> = ({ onLogin, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [classValue, setClassValue] = useState('');
  const [major, setMajor] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    // Mock register
    if (!name || !email || !password || !classValue || !major || !phone) {
      setError('Semua field wajib diisi!');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter!');
      return;
    }
    // Simulasi berhasil register dan langsung login
    const newUser: User = {
      id: 2,
      name,
      email,
      class: classValue,
      major,
      phone,
      profileImage: "👤"
    };
    onLogin(newUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Daftar Akun Baru</h1>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Nama Lengkap</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Kelas</label>
            <input
              type="text"
              value={classValue}
              onChange={(e) => setClassValue(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Jurusan</label>
            <input
              type="text"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Nomor HP</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold"
          >
            Daftar
          </button>
        </form>
        <p className="text-center mt-6">
          Sudah punya akun?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-cyan-500 hover:text-cyan-600 font-semibold"
          >
            Masuk di sini
          </button>
        </p>
      </div>
    </div>
  );
};

// Home Page (User)
const UserHome: React.FC<{
  onNavigate: (page: string, data?: any) => void;
  theme: 'light' | 'dark';
  onAddToCart: (product: Product, quantity: number) => void;
}> = ({ onNavigate, theme, onAddToCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMinPrice = minPrice ? product.price >= parseInt(minPrice) : true;
    const matchesMaxPrice = maxPrice ? product.price <= parseInt(maxPrice) : true;
    const matchesCategory = categoryFilter ? product.category === categoryFilter : true;
    return matchesSearch && matchesMinPrice && matchesMaxPrice && matchesCategory;
  });

  const availableProducts = filteredProducts.filter(p => p.stock > 0);
  const outOfStockProducts = filteredProducts.filter(p => p.stock === 0);

  return (
    <div className={`p-6 pt-24 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <div className="max-w-6xl mx-auto">
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Koperasi Sekolah
        </h1>

        {/* Search & Filter Bar */}
        <div className={`p-4 mb-6 rounded-xl ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Harga Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              />
              <input
                type="number"
                placeholder="Harga Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <select
              value={categoryFilter || ''}
              onChange={(e) => setCategoryFilter(e.target.value || null)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Semua Kategori</option>
              <option value="makanan">Makanan</option>
              <option value="minuman">Minuman</option>
              <option value="alattulis">Alat Tulis</option>
            </select>
          </div>
        </div>

        {/* Available Products */}
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
          Produk Tersedia
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {availableProducts.map(product => (
            <div
              key={product.id}
              onClick={() => onNavigate('product', product)}
              className={`cursor-pointer ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6 hover:shadow-xl transition`}
            >
              <div className="text-8xl text-center mb-4">{product.image}</div>
              <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-2`}>
                {product.name}
              </h3>
              <p className="text-cyan-500 font-semibold">Rp {product.price.toLocaleString()}</p>
              <p className="text-green-600">Stok: {product.stock}</p>
              <div className="flex items-center mt-2">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="ml-1">{product.rating}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product, 1);
                }}
                className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg"
              >
                Tambah ke Keranjang
              </button>
            </div>
          ))}
        </div>

        {/* Out of Stock Products */}
        {outOfStockProducts.length > 0 && (
          <>
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
              Stok Kosong
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {outOfStockProducts.map(product => (
                <div
                  key={product.id}
                  className={`opacity-60 grayscale ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}
                >
                  <div className="text-8xl text-center mb-4">{product.image}</div>
                  <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-2`}>
                    {product.name}
                  </h3>
                  <p className="text-cyan-500 font-semibold">Rp {product.price.toLocaleString()}</p>
                  <p className="text-red-600">Stok habis</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Product Detail
const ProductDetail: React.FC<{
  product: Product;
  onNavigate: (page: string, data?: any) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  theme: 'light' | 'dark';
}> = ({ product, onNavigate, onAddToCart, theme }) => {
  const [quantity, setQuantity] = useState(1);
  const [showRating, setShowRating] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [review, setReview] = useState('');
  const handleAddToCart = () => {
    if (product.stock === 0) {
      alert('Maaf, produk ini sedang tidak tersedia');
      return;
    }
    if (quantity > product.stock) {
      alert(`Stok tidak mencukupi! Tersedia: ${product.stock}`);
      return;
    }
    onAddToCart(product, quantity);
    alert(`${product.name} berhasil ditambahkan ke keranjang!`);
  };
  const handleSubmitRating = () => {
    alert(`Terima kasih atas rating ${userRating} bintang!`);
    setShowRating(false);
    setUserRating(0);
    setReview('');
  };
  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('home')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-4xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="text-9xl text-center mb-4">{product.image}</div>
            <div className="flex items-center justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
              <span className={`ml-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {product.rating} / 5
              </span>
            </div>
          </div>
          <div>
            <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
              {product.name}
            </h1>
            <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              {product.description}
            </p>
            <p className="text-4xl font-bold text-cyan-500 mb-4">
              Rp {product.price.toLocaleString()}
            </p>
            <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {product.stock > 0 ? (
                <span className="text-green-600">Stok tersedia: {product.stock}</span>
              ) : (
                <span className="text-red-600">Stok habis</span>
              )}
            </p>
            {product.stock > 0 && (
              <>
                <div className="mb-6">
                  <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Jumlah Pembelian
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                      className="w-20 text-center px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="p-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                  {quantity > product.stock && (
                    <p className="text-red-500 text-sm mt-2">
                      Jumlah melebihi stok yang tersedia!
                    </p>
                  )}
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold mb-4"
                >
                  Tambah ke Keranjang
                </button>
              </>
            )}
            <button
              onClick={() => setShowRating(!showRating)}
              className="w-full bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition font-semibold flex items-center justify-center gap-2"
            >
              <Star className="h-5 w-5" />
              Beri Rating
            </button>
          </div>
        </div>
        {showRating && (
          <div className={`mt-8 p-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
            <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
              Beri Rating & Ulasan
            </h3>
            <div className="flex items-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setUserRating(star)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`h-8 w-8 ${star <= userRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                  />
                </button>
              ))}
            </div>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Tulis ulasan Anda..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 mb-4"
              rows={4}
            />
            <button
              onClick={handleSubmitRating}
              className="bg-cyan-500 text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition"
            >
              Kirim Rating
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Shopping Cart
const ShoppingCart: React.FC<{
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
  theme: 'light' | 'dark';
}> = ({ cart, onNavigate, onUpdateQuantity, onRemoveItem, theme }) => {
  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('home')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-4xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Keranjang Belanja
        </h1>
        {cart.length === 0 ? (
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-center text-lg`}>
            Keranjang kamu kosong.
          </p>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div
                  key={item.product.id}
                  className={`flex items-center justify-between p-4 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{item.product.image}</div>
                    <div>
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                        {item.product.name}
                      </h3>
                      <p className="text-cyan-500 font-semibold">
                        Rp {item.product.price.toLocaleString()} x {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 bg-gray-200 rounded"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 bg-gray-200 rounded"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                Total: Rp {total.toLocaleString()}
              </span>
            </div>
            <button
              onClick={() => onNavigate('payment')}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold"
            >
              Lanjutkan ke Pembayaran
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// Payment Method Selection
const PaymentMethod: React.FC<{
  cart: CartItem[];
  onNavigate: (page: string) => void;
  theme: 'light' | 'dark';
}> = ({ cart, onNavigate, theme }) => {
  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  if (cart.length === 0) {
    onNavigate('home');
    return null;
  }

  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('cart')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-2xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Pilih Metode Pembayaran
        </h1>
        <p className={`text-xl font-semibold mb-8 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          Total: Rp {total.toLocaleString()}
        </p>
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('payment-cash')}
            className={`w-full flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
          >
            <span className="font-semibold">Cash / Tunai</span>
            <span>💵</span>
          </button>
          <button
            onClick={() => onNavigate('payment-qris')}
            className={`w-full flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
          >
            <span className="font-semibold">QRIS</span>
            <span>💳</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Cash Payment Page
const CashPayment: React.FC<{
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onClearCart: () => void;
  theme: 'light' | 'dark';
}> = ({ cart, onNavigate, onClearCart, theme }) => {
  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleConfirmPayment = () => {
    alert('Pembayaran tunai berhasil dicatat. Silakan bayar ke kasir.');
    onClearCart();
    onNavigate('home');
  };

  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('payment')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-2xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Pembayaran Cash
        </h1>
        <div className={`p-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl mb-6`}>
          <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
            Rincian Pembayaran
          </h2>
          <ul className="space-y-2 mb-4">
            {cart.map(item => (
              <li key={item.product.id} className="flex justify-between">
                <span>{item.product.name} (x{item.quantity})</span>
                <span>Rp {(item.product.price * item.quantity).toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <hr className="my-2" />
          <p className="font-bold text-lg">
            Total: Rp {total.toLocaleString()}
          </p>
        </div>
        <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-6`}>
          Silakan bawa barang ke kasir dan bayar tunai.
        </p>
        <button
          onClick={handleConfirmPayment}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg hover:from-green-600 hover:to-emerald-600 transition font-semibold"
        >
          Konfirmasi Pembayaran
        </button>
      </div>
    </div>
  );
};

// QRIS Payment Page
const QRISPayment: React.FC<{
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onClearCart: () => void;
  theme: 'light' | 'dark';
}> = ({ cart, onNavigate, onClearCart, theme }) => {
  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleConfirmPayment = () => {
    alert('Pembayaran QRIS berhasil! Status pembayaran: Lunas.');
    onClearCart();
    onNavigate('home');
  };

  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('payment')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-2xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Pembayaran QRIS
        </h1>
        <div className={`p-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl mb-6 flex flex-col items-center`}>
          <div className="bg-white p-4 rounded-lg mb-4">
            {/* Mock QR Code */}
            <div className="w-48 h-48 bg-gray-800 flex items-center justify-center">
              <span className="text-white text-sm">QR CODE MOCK</span>
            </div>
          </div>
          <p className="text-lg font-semibold">
            Total: Rp {total.toLocaleString()}
          </p>
        </div>
        <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-6`}>
          Scan QRIS di atas menggunakan aplikasi pembayaran kamu.
        </p>
        <button
          onClick={handleConfirmPayment}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg hover:from-green-600 hover:to-emerald-600 transition font-semibold"
        >
          Saya Telah Membayar
        </button>
      </div>
    </div>
  );
};

// User Profile
const UserProfile: React.FC<{
  user: User;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  language: 'id' | 'en';
  onToggleLanguage: () => void;
}> = ({ user, onNavigate, onLogout, theme, onToggleTheme, language, onToggleLanguage }) => {
  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('home')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-2xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <div className="flex flex-col items-center mb-8">
          <div className="text-8xl mb-4">{user.profileImage}</div>
          <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {user.name}
          </h1>
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{user.class}</p>
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{user.major}</p>
        </div>
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('edit-profile')}
            className={`w-full flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
          >
            <span className="font-semibold">Modifikasi Data Pengguna</span>
            <span>📝</span>
          </button>
          <button
            onClick={() => onNavigate('security')}
            className={`w-full flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
          >
            <span className="font-semibold">Pengaturan Keamanan & Akun</span>
            <span>🔒</span>
          </button>
          <button
            onClick={onToggleTheme}
            className={`w-full flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
          >
            <span className="font-semibold">Pengaturan Tema (Mode {theme === 'dark' ? 'Gelap' : 'Terang'})</span>
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>
          <button
            onClick={onToggleLanguage}
            className={`w-full flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition`}
          >
            <span className="font-semibold">Pengaturan Bahasa ({language === 'id' ? 'Indonesia' : 'English'})</span>
            <span>🌐</span>
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500 hover:bg-red-600 text-white transition"
          >
            <span className="font-semibold">Keluar</span>
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Edit Profile
const EditProfile: React.FC<{
  user: User;
  onNavigate: (page: string) => void;
  onUpdateUser: (updatedUser: User) => void;
  theme: 'light' | 'dark';
}> = ({ user, onNavigate, onUpdateUser, theme }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [classValue, setClassValue] = useState(user.class);
  const [major, setMajor] = useState(user.major);
  const [phone, setPhone] = useState(user.phone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser: User = {
      ...user,
      name,
      email,
      class: classValue,
      major,
      phone,
    };
    onUpdateUser(updatedUser);
    alert('Profil berhasil diperbarui!');
    onNavigate('profile');
  };

  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('profile')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className={`max-w-2xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Modifikasi Data Pengguna
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
              Nama Lengkap
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
              Kelas
            </label>
            <input
              type="text"
              value={classValue}
              onChange={(e) => setClassValue(e.target.value)}
              className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
              Jurusan
            </label>
            <input
              type="text"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
              Nomor HP
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold"
          >
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
};

// Security Settings
const SecuritySettings: React.FC<{
  onNavigate: (page: string) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
}> = ({ onNavigate, onLogout, theme }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Password baru tidak cocok!');
      return;
    }
    // Di sini kamu bisa kirim ke backend untuk proses ubah password
    alert('Password berhasil diubah!');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleDeleteAccount = () => {
    if (confirm('Apakah kamu yakin ingin menghapus akun? Aksi ini tidak bisa dibatalkan.')) {
      // Di sini kamu bisa kirim ke backend untuk menghapus akun
      alert('Akun Anda telah dihapus.');
      onLogout(); // Logout setelah penghapusan
    }
  };

  return (
    <div className={`p-6 pt-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
      <button
        onClick={() => onNavigate('profile')}
        className="mb-4 flex items-center text-cyan-500 hover:text-cyan-600"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>

      <div className={`max-w-2xl mx-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>

        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-6`}>
          Pengaturan Keamanan & Akun
        </h1>

        <div className="space-y-8">
          {/* Ubah Password */}
          <div>
            <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
              Ubah Password
            </h2>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                  Password Lama
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
                  required
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                  Password Baru
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
                  required
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                  Konfirmasi Password Baru
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full px-4 py-2 border ${theme === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-cyan-500`}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-2 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold"
              >
                Simpan Password Baru
              </button>
            </form>
          </div>

          <hr className={`border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`} />

          {/* Logout */}
          <div>
            <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
              Sesi & Login
            </h2>
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-3 p-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition font-semibold"
            >
              <LogOut className="h-5 w-5" />
              Keluar dari Akun
            </button>
          </div>

          <hr className={`border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`} />

          {/* Hapus Akun */}
          <div>
            <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-4`}>
              Hapus Akun (Opsi Permanen)
            </h2>
            <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              Menghapus akun akan menghapus semua data Anda secara permanen. Gunakan dengan hati-hati.
            </p>
            <button
              onClick={handleDeleteAccount}
              className="w-full flex items-center justify-center gap-3 p-3 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition font-semibold"
            >
              <Trash2 className="h-5 w-5" />
              Hapus Akun Saya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'home' | 'product' | 'cart' | 'payment' | 'payment-cash' | 'payment-qris' | 'profile' | 'edit-profile' | 'security'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<'id' | 'en'>('id');

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleNavigate = (page: string, data?: any) => {
    if (page === 'product' && data) {
      setSelectedProduct(data);
      setCurrentPage('product');
    } else {
      setCurrentPage(page as any);
    }
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setCurrentPage('login');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'id' ? 'en' : 'id');
  };

  // Render Component Berdasarkan Halaman
  if (!user && currentPage !== 'login' && currentPage !== 'register') {
    setCurrentPage('login');
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      {user && currentPage !== 'login' && currentPage !== 'register' && (
        <UserNavbar
          user={user}
          onLogout={handleLogout}
          onNavigate={handleNavigate}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          theme={theme}
        />
      )}

      {currentPage === 'login' && (
        <LoginUser onLogin={handleLogin} onNavigate={handleNavigate} />
      )}
      {currentPage === 'register' && (
        <RegisterUser onLogin={handleLogin} onNavigate={handleNavigate} />
      )}
      {currentPage === 'home' && (
        <UserHome
          onNavigate={handleNavigate}
          theme={theme}
          onAddToCart={handleAddToCart}
        />
      )}
      {currentPage === 'product' && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          theme={theme}
        />
      )}
      {currentPage === 'cart' && (
        <ShoppingCart
          cart={cart}
          onNavigate={handleNavigate}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          theme={theme}
        />
      )}
      {currentPage === 'payment' && (
        <PaymentMethod cart={cart} onNavigate={handleNavigate} theme={theme} />
      )}
      {currentPage === 'payment-cash' && (
        <CashPayment cart={cart} onNavigate={handleNavigate} onClearCart={handleClearCart} theme={theme} />
      )}
      {currentPage === 'payment-qris' && (
        <QRISPayment cart={cart} onNavigate={handleNavigate} onClearCart={handleClearCart} theme={theme} />
      )}
      {currentPage === 'profile' && user && (
        <UserProfile
          user={user}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
          language={language}
          onToggleLanguage={toggleLanguage}
        />
      )}
      {currentPage === 'edit-profile' && user && (
        <EditProfile
          user={user}
          onNavigate={handleNavigate}
          onUpdateUser={handleUpdateUser}
          theme={theme}
        />
      )}
      {currentPage === 'security' && (
        <SecuritySettings
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          theme={theme}
        />
      )}
    </div>
  );
};

export default App;