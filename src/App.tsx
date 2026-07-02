import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Menu, X, ChevronRight, Shield, Thermometer, Volume2, Leaf } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Klasik Beyaz PVC Pencere',
    category: 'Pencereler',
    image: '/images.jpg',
    description: 'Mükemmel ısı ve ses yalıtımı sağlayan, uzun ömürlü klasik beyaz PVC pencere.',
    features: ['Çift cam', 'Kolay bakım', '1 yıl garanti'],
  },
  {
    id: 2,
    name: 'Sürgülü PVC Pencere',
    category: 'Pencereler',
    image: '/basit-surme-pencere-kapi-sistemi-agaoglu-pvc.jpg',
    description: 'Balkon ve teras için ideal, geniş açıklık sağlayan modern sürgülü PVC pencere sistemi.',
    features: ['Akıcı sürgülü mekanizma', 'Hava koşullarına dayanıklı', 'Güvenlik kilidi'],
  },
  {
    id: 3,
    name: 'Eğip-Döndürme PVC Pencere',
    category: 'Pencereler',
    image: '/vasistas-acilim-pencere-kapi-sistemi-agaoglu-pvc.jpg',
    description: 'Hem eğilerek hem de döndürülerek açılabilen çok fonksiyonlu PVC pencere.',
    features: ['Çift açma modu', 'Çocuk güvenliği', 'Mükemmel havalandırma', 'Termal yalıtım'],
  },
  {
    id: 4,
    name: 'Sabit Sineklik',
    category: 'Sineklikler',
    image: '/sabit-sineklik-semih-1.jpg',
    description: 'Pencere ve kapılarınıza sabit olarak monte edilen, sinek ve böceklere karşı tam koruma sağlayan sineklik.',
    features: ['Alüminyum çerçeve', 'Fiberglas file', 'Uzun ömürlü', 'Ekonomik çözüm'],
  },
  {
    id: 5,
    name: 'Sürgülü Sineklik',
    category: 'Sineklikler',
    image: '/Surme_Cift_Butun.png',
    description: 'Sürgülü pencere ve kapılarla uyumlu, kolayca açılıp kapanabilen pratik sineklik sistemi.',
    features: ['Kolay kullanım', 'Pürüzsüz sürgü', 'Özel boyut', 'Paslanmaz raya'],
  },
  {
    id: 6,
    name: 'Plisse (Katlı) Sineklik',
    category: 'Sineklikler',
    image: '/kapi-antrasit.webp',
    description: 'Akordiyon tarzında katlanabilen estetik ve pratik plisse sineklik. En şık sineklik çözümü.',
    features: ['Kompakt katlanma', 'Her boyuta uygun', 'Yüksek estetik', 'Tam koruma'],
  },
];

const benefits = [
  { icon: Shield, title: 'Böcek Koruması', description: 'Sineklik ve filtre sistemleriyle tam böcek koruması' },
  { icon: Thermometer, title: 'Isı Yalıtımı', description: 'PVC pencerelerle enerji tasarrufu ve üstün ısıl performans' },
  { icon: Volume2, title: 'Ses Yalıtımı', description: 'Gelişmiş çift cam sistemiyle gürültü azaltma' },
  { icon: Leaf, title: 'Çevre Dostu', description: 'Sürdürülebilir malzemeler ve doğa dostu tasarım' },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filteredProducts = activeCategory === 'Tümü'
    ? products
    : products.filter(p => p.category === activeCategory);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <img
                src="/ChatGPT_Image_9_Haz_2026_23_53_13.png"
                alt="SinekArt Logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-600 hover:text-sky-600 transition-colors font-medium">Ana Sayfa</button>
              <button onClick={() => scrollToSection('products')} className="text-gray-600 hover:text-sky-600 transition-colors font-medium">Ürünler</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-sky-600 transition-colors font-medium">Hakkımızda</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-600 hover:text-sky-600 transition-colors font-medium">İletişim</button>
            </nav>

            <button
              className="hidden md:flex items-center gap-2 bg-sky-600 text-white px-5 py-2.5 rounded-lg hover:bg-sky-700 transition-colors font-medium"
              onClick={() => scrollToSection('contact')}
            >
              <Phone className="w-4 h-4" />
              Teklif Al
            </button>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4">
            <div className="flex flex-col gap-2 px-4">
              <button onClick={() => scrollToSection('home')} className="text-left py-2 text-gray-600 hover:text-sky-600">Ana Sayfa</button>
              <button onClick={() => scrollToSection('products')} className="text-left py-2 text-gray-600 hover:text-sky-600">Ürünler</button>
              <button onClick={() => scrollToSection('about')} className="text-left py-2 text-gray-600 hover:text-sky-600">Hakkımızda</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-gray-600 hover:text-sky-600">İletişim</button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-20 relative min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-sky-500/20 border border-sky-400/30 text-sky-300 px-4 py-2 rounded-full text-sm mb-6">
              <Shield className="w-4 h-4" />
              Küçük Detaylar, Büyük Koruma.
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Evinizi Premium
              <span className="text-sky-400"> PVC Pencereler</span> & Sinekliklerle Koruyun
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Yüksek kaliteli PVC pencere ve sineklik koleksiyonumuzu keşfedin.
              Böcek korumalı ve uzun ömürlü şekilde üretildi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('products')}
                className="inline-flex items-center justify-center gap-2 bg-sky-500 text-white px-8 py-4 rounded-lg hover:bg-sky-600 transition-all font-medium text-lg shadow-lg shadow-sky-500/30"
              >
                Ürünleri İncele
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all font-medium text-lg border border-white/20"
              >
                <Phone className="w-5 h-5" />
                Bize Ulaşın
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-sky-200 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky-100 transition-colors">
                  <benefit.icon className="w-6 h-6 text-sky-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ürünlerimiz</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dayanıklılık, verimlilik ve konfor için tasarlanmış premium PVC pencere
              ve sineklik seçimimize göz atın.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['Tümü', 'Pencereler', 'Sineklikler'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-sky-600 text-white shadow-lg shadow-sky-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-sky-200 hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-sky-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full border border-gray-100"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sky-600 font-medium">Hakkımızda</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Kaliteli Pencere & Sineklik için Güvenilir Partneriniz
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                18 yılı aşkın deneyimiyle SinekArt, ev sahiplerine ve işletmelere
                premium PVC pencere ve sineklik çözümleri sunmaktadır. Kalite, yenilik
                ve müşteri memnuniyetine olan bağlılığımız, bölgede önde gelen bir
                sağlayıcı olmamızı sağlamıştır.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-3xl font-bold text-sky-600">18+</div>
                  <div className="text-gray-600 text-sm">Yıllık Deneyim</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-sky-600">5000+</div>
                  <div className="text-gray-600 text-sm">Tamamlanan Proje</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-sky-600">1</div>
                  <div className="text-gray-600 text-sm">Yıl Garanti</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-sky-600">%100</div>
                  <div className="text-gray-600 text-sm">Müşteri Memnuniyeti</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Atölyemiz"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-sky-600 text-white p-6 rounded-xl shadow-xl">
                <div className="text-2xl font-bold">Profesyonel</div>
                <div className="text-sky-100 text-sm">Montaj Hizmeti</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">İletişim</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Sorularınız, teklifleriniz veya danışmanlık randevusu için bizimle iletişime geçin.
              Size en uygun çözümü bulmak için buradayız.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl p-8 text-white">
              <Phone className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Telefon</h3>
              <p className="text-sky-100 mb-1">Bizi direkt arayın</p>
              <a href="tel:+905356801021" className="text-2xl font-bold hover:text-sky-200 transition-colors">
                0535 680 10 21
              </a>
              <p className="text-sky-100 mb-1 mt-2">Diğer numaramız</p>
              <a href="tel:+905363422496" className="text-2xl font-bold hover:text-sky-200 transition-colors">
                0536 342 24 96
              </a>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <Mail className="w-10 h-10 text-sky-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">E-posta</h3>
              <p className="text-gray-600 mb-1">Bize mesaj gönderin</p>
              <a href="mailto:info@sinekart.com" className="text-lg font-medium text-sky-600 hover:text-sky-700 transition-colors">
                info@sinekart.com
              </a>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <MapPin className="w-10 h-10 text-sky-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Adres</h3>
              <p className="text-gray-600 mb-1">Showroom'umuza uğrayın</p>
              <p className="text-gray-900 font-medium">
                Yukarı Dudullu, Necip Fazıl Blv. No:44/103<br />
                34773 Ümraniye/İstanbul
              </p>
            </div>
          </div>

          <div className="mt-12 bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-sky-600" />
              <h3 className="text-xl font-semibold text-gray-900">Çalışma Saatleri</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex justify-between sm:block">
                <span className="text-gray-600">Pazartesi - Cuma</span>
                <span className="font-medium text-gray-900 sm:block">08:00 - 18:00</span>
              </div>
              <div className="flex justify-between sm:block">
                <span className="text-gray-600">Cumartesi</span>
                <span className="font-medium text-gray-900 sm:block">09:00 - 16:00</span>
              </div>
              <div className="flex justify-between sm:block">
                <span className="text-gray-600">Pazar</span>
                <span className="font-medium text-gray-900 sm:block">Kapalı</span>
              </div>
              <div className="flex justify-between sm:block">
                <span className="text-gray-600">Acil Servis</span>
                <span className="font-medium text-sky-600 sm:block">7/24 Ulaşılabilir</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center">
              <img
                src="/ChatGPT_Image_9_Haz_2026_23_53_13.png"
                alt="SinekArt Logo"
                className="h-14 w-auto object-contain brightness-0 invert"
              />
            </div>
            <div className="flex gap-6 text-gray-400 text-sm">
              <button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Ana Sayfa</button>
              <button onClick={() => scrollToSection('products')} className="hover:text-white transition-colors">Ürünler</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Hakkımızda</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">İletişim</button>
            </div>
            <div className="text-gray-400 text-sm">
              &copy; 2024 SinekArt. Tüm hakları saklıdır.
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <img
              src="/ChatGPT_Image_9_Haz_2026_23_53_13.png"
              alt="SinekArt Logo"
              className="h-24 w-auto object-contain opacity-80"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
