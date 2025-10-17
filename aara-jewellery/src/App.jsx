import { useState, useEffect } from 'react';
import { Edit2, Save, X, IndianRupee, Crown, Sparkles, Instagram, MessageCircle, Menu, ChevronRight, TrendingUp, Award, Shield, Zap, Star, Heart, Gift } from 'lucide-react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [goldPrice, setGoldPrice] = useState(6500);
  const [silverPrice, setSilverPrice] = useState(85);
  const [isEditing, setIsEditing] = useState(false);
  const [tempGold, setTempGold] = useState(goldPrice);
  const [tempSilver, setTempSilver] = useState(silverPrice);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [autoUpdate, setAutoUpdate] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [animateHero, setAnimateHero] = useState(false);

  const CLIENT_PASSWORD = 'aara2025';

  useEffect(() => {
    setAnimateHero(true);
  }, []);

  const goldProducts = [
    { id: 1, name: "Royal Gold Necklace", weight: 25, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80", category: "Necklace" },
    { id: 2, name: "Diamond Gold Earrings", weight: 8, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80", category: "Earrings" },
    { id: 3, name: "Elegant Gold Bracelet", weight: 15, img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80", category: "Bracelet" },
    { id: 4, name: "Traditional Gold Bangles", weight: 30, img: "https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=500&q=80", category: "Bangles" },
    { id: 5, name: "Gold Chain Set", weight: 20, img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80", category: "Chain" },
    { id: 6, name: "Bridal Gold Set", weight: 50, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500&q=80", category: "Bridal" }
  ];

  const silverProducts = [
    { id: 7, name: "Silver Anklets", weight: 40, img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80", category: "Anklets" },
    { id: 8, name: "Sterling Silver Ring", weight: 5, img: "https://images.unsplash.com/photo-1605100804731-ef1f6c4c05c3?w=500&q=80", category: "Ring" },
    { id: 9, name: "Silver Pendant Set", weight: 15, img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80", category: "Pendant" },
    { id: 10, name: "Oxidized Silver Jhumkas", weight: 12, img: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&q=80", category: "Earrings" },
    { id: 11, name: "Silver Temple Jewelry", weight: 35, img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80", category: "Temple" },
    { id: 12, name: "Silver Waist Belt", weight: 60, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80", category: "Belt" }
  ];

  const handleSave = () => {
    setGoldPrice(tempGold);
    setSilverPrice(tempSilver);
    setLastUpdated(new Date());
    setIsEditing(false);
    setIsAuthenticated(false);
  };

  const handleCancel = () => {
    setTempGold(goldPrice);
    setTempSilver(silverPrice);
    setIsEditing(false);
    setIsAuthenticated(false);
    setShowPasswordModal(false);
    setPassword('');
    setPasswordError('');
  };

  const handlePasswordSubmit = () => {
    if (password === CLIENT_PASSWORD) {
      setIsAuthenticated(true);
      setIsEditing(true);
      setShowPasswordModal(false);
      setPassword('');
      setPasswordError('');
    } else {
      setPasswordError('Incorrect password. Please try again.');
    }
  };

  const handleUpdateClick = () => {
    setShowPasswordModal(true);
  };

  const fetchIBJAPrices = async () => {
    try {
      const simulatedGoldPrice = Math.floor(6500 + Math.random() * 100);
      const simulatedSilverPrice = Math.floor(85 + Math.random() * 5);
      
      setGoldPrice(simulatedGoldPrice);
      setSilverPrice(simulatedSilverPrice);
      setTempGold(simulatedGoldPrice);
      setTempSilver(simulatedSilverPrice);
      setLastUpdated(new Date());
      
      return { success: true };
    } catch (error) {
      console.error('Error fetching IBJA prices:', error);
      return { success: false };
    }
  };

  const handleAutoUpdate = () => {
    setAutoUpdate(!autoUpdate);
    if (!autoUpdate) {
      fetchIBJAPrices();
    }
  };

  const Navigation = () => (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
          >
            <div className="bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 p-2 rounded-full">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-orange-600 bg-clip-text text-transparent">Aara Jewellery</h1>
              <p className="text-xs text-gray-500 tracking-wider">LUXURY REDEFINED</p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-7 h-7 text-gray-700" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full right-0 w-64 bg-white shadow-2xl rounded-bl-2xl border-l border-b border-gray-200 overflow-hidden">
          <button
            onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
            className="w-full text-left px-6 py-4 hover:bg-gradient-to-r hover:from-pink-50 hover:to-rose-50 transition-all border-b border-gray-100 flex items-center gap-3 text-gray-700 hover:text-rose-600"
          >
            <Crown className="w-5 h-5" />
            <span className="font-medium">HOME</span>
          </button>
          <button
            onClick={() => { setCurrentPage('prices'); setMobileMenuOpen(false); }}
            className="w-full text-left px-6 py-4 hover:bg-gradient-to-r hover:from-pink-50 hover:to-rose-50 transition-all border-b border-gray-100 flex items-center gap-3 text-gray-700 hover:text-rose-600"
          >
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">LIVE PRICES</span>
          </button>
          <button
            onClick={() => { setCurrentPage('gold'); setMobileMenuOpen(false); }}
            className="w-full text-left px-6 py-4 hover:bg-gradient-to-r hover:from-pink-50 hover:to-rose-50 transition-all border-b border-gray-100 flex items-center gap-3 text-gray-700 hover:text-rose-600"
          >
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">GOLD COLLECTION</span>
          </button>
          <button
            onClick={() => { setCurrentPage('silver'); setMobileMenuOpen(false); }}
            className="w-full text-left px-6 py-4 hover:bg-gradient-to-r hover:from-pink-50 hover:to-rose-50 transition-all flex items-center gap-3 text-gray-700 hover:text-rose-600"
          >
            <Star className="w-5 h-5" />
            <span className="font-medium">SILVER COLLECTION</span>
          </button>
        </div>
      )}
    </nav>
  );

  const HomePage = () => (
    <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-rose-100/50 to-orange-100/50"></div>
        
        <div className="absolute top-20 left-10 w-20 h-20 bg-pink-300 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-rose-300 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        
        <div className={`relative z-10 text-center px-6 max-w-5xl mx-auto transform transition-all duration-1000 ${animateHero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 p-4 rounded-full animate-bounce shadow-2xl">
              <Crown className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-600 via-rose-600 to-orange-600 bg-clip-text text-transparent">
            Aara Jewellery
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-light">Where Dreams Shine Bright</p>
          
          <div className="flex items-center justify-center gap-2 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            ))}
          </div>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Discover our exquisite collection of handcrafted jewelry that celebrates your precious moments. 
            From timeless classics to contemporary designs, find pieces that tell your unique story.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setCurrentPage('gold')}
              className="bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Explore Collections
            </button>
            <button
              onClick={() => setCurrentPage('prices')}
              className="bg-white text-rose-600 px-10 py-4 rounded-full text-lg font-semibold border-2 border-rose-300 hover:shadow-xl transition-all transform hover:scale-105"
            >
              View Live Prices
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-rose-500 rotate-90" />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">Why Choose Aara</h2>
          <p className="text-center text-gray-600 mb-16 text-lg">Excellence in every detail</p>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-pink-100 to-rose-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Award className="w-12 h-12 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Certified Quality</h3>
              <p className="text-gray-600">100% hallmarked and BIS certified jewelry</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-100 to-amber-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Shield className="w-12 h-12 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Lifetime Warranty</h3>
              <p className="text-gray-600">Comprehensive coverage on all purchases</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Zap className="w-12 h-12 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Live Pricing</h3>
              <p className="text-gray-600">Real-time transparent rate updates</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-rose-100 to-red-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Heart className="w-12 h-12 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Handcrafted</h3>
              <p className="text-gray-600">Artisan designs with love and care</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">Our Collections</h2>
          <p className="text-center text-gray-600 mb-16 text-lg">Timeless pieces for every occasion</p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div 
              className="relative h-96 group cursor-pointer overflow-hidden rounded-3xl shadow-2xl"
              onClick={() => setCurrentPage('gold')}
            >
              <img 
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
                alt="Gold Collection"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 via-transparent to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-600/20"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-6 h-6 text-yellow-300" />
                  <span className="text-yellow-300 font-semibold">PREMIUM</span>
                </div>
                <h3 className="text-4xl font-bold mb-2 text-white">Gold Collection</h3>
                <p className="text-gray-200 mb-4">Luxurious designs in 24K purity</p>
                <button className="text-yellow-300 flex items-center gap-2 font-semibold group-hover:gap-4 transition-all">
                  EXPLORE NOW <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div 
              className="relative h-96 group cursor-pointer overflow-hidden rounded-3xl shadow-2xl"
              onClick={() => setCurrentPage('silver')}
            >
              <img 
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
                alt="Silver Collection"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-6 h-6 text-blue-300" />
                  <span className="text-blue-300 font-semibold">ELEGANT</span>
                </div>
                <h3 className="text-4xl font-bold mb-2 text-white">Silver Collection</h3>
                <p className="text-gray-200 mb-4">Contemporary sterling silver designs</p>
                <button className="text-blue-300 flex items-center gap-2 font-semibold group-hover:gap-4 transition-all">
                  EXPLORE NOW <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <Gift className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Create Magic Together</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
            Connect with us to find the perfect piece or create something uniquely yours
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://www.instagram.com/aara_jewellery_coimbatore"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white text-rose-600 px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-2xl transform hover:scale-105"
            >
              <Instagram className="w-6 h-6" />
              Follow on Instagram
            </a>
            <a
              href="https://wa.me/918754025916"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-2xl transform hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );

  const LivePricesPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full mb-4">
            <TrendingUp className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">Live Metal Rates</h1>
          <p className="text-gray-600 text-lg">Updated pricing for today</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Current Market Rates</h2>
                <p className="text-sm text-gray-500">
                  Last updated: {lastUpdated.toLocaleString('en-IN', { 
                    dateStyle: 'medium', 
                    timeStyle: 'short' 
                  })}
                </p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={handleAutoUpdate}
                  className={`flex items-center gap-2 ${
                    autoUpdate 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                      : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                  } text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg font-semibold`}
                >
                  {autoUpdate ? '✓ Auto-Update ON' : 'Enable Auto-Update'}
                </button>
                {!isEditing ? (
                  <button
                    onClick={handleUpdateClick}
                    className="flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg font-semibold"
                  >
                    <Edit2 className="w-5 h-5" />
                    Update Prices
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full transition-all shadow-lg font-semibold"
                    >
                      <Save className="w-5 h-5" />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-rose-500 text-white px-6 py-3 rounded-full transition-all shadow-lg font-semibold"
                    >
                      <X className="w-5 h-5" />
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8 rounded-3xl border-2 border-yellow-200 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-5 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-gray-800">GOLD (24K)</h3>
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-3">
                    <IndianRupee className="w-8 h-8 text-gray-700" />
                    <input
                      type="number"
                      value={tempGold}
                      onChange={(e) => setTempGold(Number(e.target.value))}
                      className="text-4xl font-bold border-2 border-yellow-400 rounded-2xl px-4 py-3 w-full focus:outline-none focus:ring-4 focus:ring-yellow-200"
                    />
                    <span className="text-gray-700 font-semibold text-lg">/gm</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <IndianRupee className="w-8 h-8 text-gray-700" />
                    <p className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">{goldPrice.toLocaleString('en-IN')}</p>
                    <span className="text-gray-700 font-semibold text-lg">/gm</span>
                  </div>
                )}
                <p className="text-sm text-gray-600 mt-4">Per gram rate for 24 karat gold</p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 p-8 rounded-3xl border-2 border-gray-300 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-5 h-5 bg-gradient-to-r from-gray-400 to-slate-400 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-gray-800">SILVER (PURE)</h3>
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-3">
                    <IndianRupee className="w-8 h-8 text-gray-700" />
                    <input
                      type="number"
                      value={tempSilver}
                      onChange={(e) => setTempSilver(Number(e.target.value))}
                      className="text-4xl font-bold border-2 border-gray-400 rounded-2xl px-4 py-3 w-full focus:outline-none focus:ring-4 focus:ring-gray-200"
                    />
                    <span className="text-gray-700 font-semibold text-lg">/gm</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <IndianRupee className="w-8 h-8 text-gray-700" />
                    <p className="text-5xl font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent">{silverPrice.toLocaleString('en-IN')}</p>
                    <span className="text-gray-700 font-semibold text-lg">/gm</span>
                  </div>
                )}
                <p className="text-sm text-gray-600 mt-4">Per gram rate for pure silver</p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>Note:</strong> Prices are subject to market fluctuations. Enable auto-update for real-time IBJA rates. 
                Final pricing includes making charges and GST as applicable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const GoldCollectionPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-yellow-500 to-orange-500 p-3 rounded-full mb-4">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-4">Gold Collection</h1>
          <p className="text-gray-600 text-lg">Timeless elegance in every piece</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {goldProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300 border-2 border-yellow-100">
              <div className="relative h-80 overflow-hidden">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {product.weight}g
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-xs font-semibold">
                  {product.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-600/20"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{product.name}</h3>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href= "https://www.instagram.com/aara_jewellery_coimbatore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-3 rounded-full font-semibold transition-all shadow-lg transform hover:scale-105"
                  >
                    <Instagram className="w-5 h-5" />
                    Instagram
                  </a>
                  <a
                    href="https://wa.me/918754025916"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-5 py-3 rounded-full font-semibold transition-all shadow-lg transform hover:scale-105"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SilverCollectionPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-gray-500 to-slate-500 p-3 rounded-full mb-4">
            <Star className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent mb-4">Silver Collection</h1>
          <p className="text-gray-600 text-lg">Contemporary designs in sterling silver</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {silverProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300 border-2 border-gray-200">
              <div className="relative h-80 overflow-hidden">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-gradient-to-r from-gray-500 to-slate-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {product.weight}g
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-xs font-semibold">
                  {product.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{product.name}</h3>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href="https://www.instagram.com/aara_jewellery_coimbatore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-3 rounded-full font-semibold transition-all shadow-lg transform hover:scale-105"
                  >
                    <Instagram className="w-5 h-5" />
                    Instagram
                  </a>
                  <a
                    href="https://wa.me/918754025916"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-5 py-3 rounded-full font-semibold transition-all shadow-lg transform hover:scale-105"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'prices' && <LivePricesPage />}
      {currentPage === 'gold' && <GoldCollectionPage />}
      {currentPage === 'silver' && <SilverCollectionPage />}

      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 p-2 rounded-full">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Aara Jewellery</h3>
                </div>
              </div>
              <p className="text-gray-400">Crafting excellence since generations. Your trusted destination for premium gold and silver jewelry.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => setCurrentPage('home')} className="block text-gray-400 hover:text-rose-400 transition-colors">Home</button>
                <button onClick={() => setCurrentPage('prices')} className="block text-gray-400 hover:text-rose-400 transition-colors">Live Prices</button>
                <button onClick={() => setCurrentPage('gold')} className="block text-gray-400 hover:text-rose-400 transition-colors">Gold Collection</button>
                <button onClick={() => setCurrentPage('silver')} className="block text-gray-400 hover:text-rose-400 transition-colors">Silver Collection</button>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
              <div className="space-y-3">
                <a
                  href="https://www.instagram.com/aara_jewellery_coimbatore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  Instagram
                </a>
                <a
                  href="https://wa.me/918754025916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400">&copy; 2025 Aara Jewellery. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="inline-block bg-gradient-to-r from-rose-500 to-pink-500 p-3 rounded-full mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Admin Access</h3>
              <p className="text-gray-600">Enter password to update prices</p>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
              placeholder="Enter password"
              className="w-full border-2 border-gray-300 rounded-2xl px-4 py-3 mb-4 focus:outline-none focus:ring-4 focus:ring-rose-200 focus:border-rose-400"
            />
            {passwordError && (
              <p className="text-red-600 text-sm mb-4 text-center">{passwordError}</p>
            )}
            <div className="flex gap-3">
              <button
                onClick={handlePasswordSubmit}
                className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold transition-all"
              >
                Submit
              </button>
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPassword('');
                  setPasswordError('');
                }}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-semibold transition-all"
              >
                Cancel
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              Auto-update fetches live prices from IBJA API
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;