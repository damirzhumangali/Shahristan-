import React, { useState, useEffect } from 'react';
import { Wifi, Coffee, Car, Wind, Utensils, Dumbbell, Phone, Mail, MapPin, Clock, Star, ChevronDown, Menu, X, ArrowUp, Check, Users, Bath } from 'lucide-react';

const colors = {
  primary: '#1B4332',
  accent: '#C9A84C',
  bg: '#F8F6F1',
  text: '#1A1A1A',
  muted: '#6B6B6B',
};

const waLink = (msg) => `https://wa.me/77001234567?text=${encodeURIComponent(msg)}`;

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const rooms = [
  {
    title: 'Стандартный',
    description: 'Уютный номер для комфортного отдыха',
    price: '15 000',
    amenities: ['Wi-Fi', 'Кондиционер', 'Телевизор'],
    image: 'standard'
  },
  {
    title: 'Комфорт',
    description: 'Просторный номер с улучшенным дизайном',
    price: '20 000',
    amenities: ['Wi-Fi', 'Мини-бар', 'Рабочее место'],
    image: 'comfort'
  },
  {
    title: 'Люкс',
    description: 'Премиальный номер с панорамным видом',
    price: '35 000',
    amenities: ['Wi-Fi', 'Джакузи', 'Гостиная'],
    image: 'luxury'
  }
];

const amenities = [
  { icon: Wifi, label: 'Бесплатный Wi-Fi' },
  { icon: Utensils, label: 'Завтрак включён' },
  { icon: Car, label: 'Парковка' },
  { icon: Wind, label: 'Кондиционер' },
  { icon: Coffee, label: 'Кофе-поинт' },
  { icon: Dumbbell, label: 'Фитнес-центр' },
  { icon: Bath, label: 'Прачечная' },
  { icon: Users, label: 'Конференц-зал' }
];

const reviews = [
  {
    name: 'Александр Петров',
    city: 'Алматы',
    date: '15 марта 2024',
    rating: 5,
    text: 'Отличная гостиница в центре города. Чисто, комфортно, персонал очень дружелюбный. Завтраки вкусные, разнообразные.'
  },
  {
    name: 'Мария Иванова',
    city: 'Астана',
    date: '2 марта 2024',
    rating: 5,
    text: 'Проживали семьей. Всё понравилось! Особенно расположение и обслуживание. Рекомендую!'
  },
  {
    name: 'Тимур Нурсултанов',
    city: 'Шымкент',
    date: '18 февраля 2024',
    rating: 5,
    text: 'Лучший отель в Таразе! Соответствует 4 звёздам. Вернусь ещё обязательно.'
  }
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold" style={{ color: colors.primary }}>Shahristan</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollTo('about')} className="text-gray-700 hover:text-primary transition-colors">О нас</button>
            <button onClick={() => scrollTo('rooms')} className="text-gray-700 hover:text-primary transition-colors">Номера</button>
            <button onClick={() => scrollTo('amenities')} className="text-gray-700 hover:text-primary transition-colors">Услуги</button>
            <button onClick={() => scrollTo('reviews')} className="text-gray-700 hover:text-primary transition-colors">Отзывы</button>
            <button onClick={() => scrollTo('contacts')} className="text-gray-700 hover:text-primary transition-colors">Контакты</button>
            <button 
              onClick={() => window.open(waLink('Хочу забронировать номер в отеле Shahristan'), '_blank')}
              className="px-4 py-2 rounded-lg text-white font-medium transition-all hover:shadow-lg"
              style={{ backgroundColor: colors.accent }}
            >
              Забронировать
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-2 space-y-2">
            <button onClick={() => { scrollTo('about'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700">О нас</button>
            <button onClick={() => { scrollTo('rooms'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700">Номера</button>
            <button onClick={() => { scrollTo('amenities'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700">Услуги</button>
            <button onClick={() => { scrollTo('reviews'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700">Отзывы</button>
            <button onClick={() => { scrollTo('contacts'); setMenuOpen(false); }} className="block w-full text-left py-2 text-gray-700">Контакты</button>
            <button 
              onClick={() => window.open(waLink('Хочу забронировать номер в отеле Shahristan'), '_blank')}
              className="w-full mt-2 px-4 py-2 rounded-lg text-white font-medium"
              style={{ backgroundColor: colors.accent }}
            >
              Забронировать
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center">
    <div className="absolute inset-0">
      <img 
        src="https://picsum.photos/seed/shahristan-hotel/1920/1080" 
        alt="Shahristan Hotel"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50"></div>
    </div>
    
    <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-bold mb-6">Shahristan</h1>
      <p className="text-xl md:text-2xl mb-8 opacity-90">4 звезды · Рейтинг 4.9 · Центр Тараза</p>
      <p className="text-lg mb-10 opacity-80 max-w-2xl mx-auto">
        Премиальный комфорт в сердце города. Лучший отель Тараза по отзывам гостей.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => window.open(waLink('Хочу забронировать номер в отеле Shahristan'), '_blank')}
          className="px-8 py-4 rounded-lg text-white font-semibold text-lg transition-all hover:shadow-xl transform hover:scale-105"
          style={{ backgroundColor: colors.accent }}
        >
          Забронировать сейчас
        </button>
        <button 
          onClick={() => scrollTo('rooms')}
          className="px-8 py-4 rounded-lg border-2 border-white text-white font-semibold text-lg hover:bg-white hover:text-primary transition-all"
        >
          Смотреть номера
        </button>
      </div>
    </div>
    
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <ChevronDown size={32} className="text-white opacity-70" />
    </div>
  </section>
);

const TrustBar = () => (
  <section className="bg-gray-900 text-white py-6">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
      <div className="flex items-center justify-center space-x-3">
        <Star className="text-yellow-400" size={24} />
        <div>
          <div className="font-semibold">389 отзывов</div>
          <div className="text-sm opacity-80">Booking.com и 2ГИС</div>
        </div>
      </div>
      <div className="flex items-center justify-center space-x-3">
        <Check className="text-green-400" size={24} />
        <div>
          <div className="font-semibold">Лучший рейтинг в Таразе</div>
          <div className="text-sm opacity-80">4.9 / 5.0</div>
        </div>
      </div>
      <div className="flex items-center justify-center space-x-3">
        <Utensils className="text-orange-400" size={24} />
        <div>
          <div className="font-semibold">Завтрак включён</div>
          <div className="text-sm opacity-80">Шведский стол</div>
        </div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6" style={{ color: colors.primary }}>
            О гостинице Shahristan
          </h2>
          <p className="text-lg leading-relaxed mb-4" style={{ color: colors.muted }}>
            Отель Shahristan — это островок премиального комфорта в самом сердце Тараза. 
            Мы предлагаем нашим гостям идеальное сочетание традиционного казахского гостеприимства 
            и современных стандартов сервиса.
          </p>
          <p className="text-lg leading-relaxed mb-4" style={{ color: colors.muted }}>
            Наша команда стремится сделать ваше пребывание максимально комфортным. 
            Расположенный на улице Пушкина, 5, отель обеспечивает удобный доступ к главным 
            достопримечательностям и деловым центрам города.
          </p>
          <p className="text-lg leading-relaxed" style={{ color: colors.muted }}>
            Каждая деталь в отеле продумана для вашего отдыха: от уютных номеров до 
            изысканных блюд в ресторане. Мы гордимся званием лучшей гостиницы Тараза 
            и работаем на то, чтобы оправдать ваше доверие.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold mb-2" style={{ color: colors.accent }}>4+</div>
            <div className="text-sm" style={{ color: colors.muted }}>Года на рынке</div>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold mb-2" style={{ color: colors.accent }}>24/7</div>
            <div className="text-sm" style={{ color: colors.muted }}>Регистрация</div>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold mb-2" style={{ color: colors.accent }}>50+</div>
            <div className="text-sm" style={{ color: colors.muted }}>Номеров</div>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold mb-2" style={{ color: colors.accent }}>4.9</div>
            <div className="text-sm" style={{ color: colors.muted }}>Рейтинг гостей</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Rooms = () => (
  <section id="rooms" className="py-20" style={{ backgroundColor: colors.bg }}>
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>
          Наши номера
        </h2>
        <p className="text-lg" style={{ color: colors.muted }}>
          Комфортные номера для любого бюджета
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {rooms.map((room, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
            <img 
              src={`https://picsum.photos/seed/${room.image}/400/250`}
              alt={room.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>{room.title}</h3>
              <p className="text-gray-600 mb-4">{room.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {room.amenities.map((amenity, i) => (
                  <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                    {amenity}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold" style={{ color: colors.accent }}>{room.price}</span>
                  <span className="text-gray-500"> ₸/ночь</span>
                </div>
                <button 
                  onClick={() => window.open(waLink(`Хочу забронировать номер "${room.title}" в отеле Shahristan`), '_blank')}
                  className="px-4 py-2 rounded-lg text-white font-medium transition-all hover:shadow-lg"
                  style={{ backgroundColor: colors.accent }}
                >
                  Выбрать
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Amenities = () => (
  <section id="amenities" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>
          Услуги и удобства
        </h2>
        <p className="text-lg" style={{ color: colors.muted }}>
          Всё необходимое для комфортного пребывания
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {amenities.map((amenity, index) => {
          const Icon = amenity.icon;
          return (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center transition-all group-hover:scale-110" 
                   style={{ backgroundColor: colors.bg }}>
                <Icon size={32} style={{ color: colors.primary }} className="group-hover:text-accent transition-colors" />
              </div>
              <p className="text-sm font-medium">{amenity.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Reviews = () => (
  <section id="reviews" className="py-20" style={{ backgroundColor: colors.bg }}>
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>
          Отзывы наших гостей
        </h2>
        <p className="text-lg" style={{ color: colors.muted }}>
          Что говорят о нас посетители
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                <Users size={24} className="text-gray-500" />
              </div>
              <div>
                <div className="font-semibold">{review.name}</div>
                <div className="text-sm text-gray-500">{review.city}</div>
              </div>
            </div>
            
            <div className="flex mb-3">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} size={16} className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'} />
              ))}
            </div>
            
            <p className="text-gray-700 mb-3">{review.text}</p>
            <div className="text-sm text-gray-500">{review.date}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTABanner = () => (
  <section className="relative py-20">
    <div className="absolute inset-0">
      <img 
        src="https://picsum.photos/seed/shahristan-cta/1920/400"
        alt="CTA Background"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60"></div>
    </div>
    
    <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
      <h2 className="text-4xl font-bold mb-4">
        Забронируйте напрямую — без комиссии
      </h2>
      <p className="text-xl mb-8 opacity-90">
        Лучшая цена гарантирована. Никаких посредников и скрытых платежей.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => window.open(waLink('Хочу забронировать номер в отеле Shahristan напрямую'), '_blank')}
          className="px-8 py-4 rounded-lg bg-green-600 text-white font-semibold text-lg transition-all hover:bg-green-700 hover:shadow-xl flex items-center justify-center space-x-2"
        >
          <Phone size={20} />
          <span>WhatsApp</span>
        </button>
        <a 
          href="tel:+77001234567"
          className="px-8 py-4 rounded-lg border-2 border-white text-white font-semibold text-lg hover:bg-white hover:text-primary transition-all flex items-center justify-center space-x-2"
        >
          <Phone size={20} />
          <span>Позвонить</span>
        </a>
      </div>
    </div>
  </section>
);

const Contacts = () => (
  <section id="contacts" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>
          Контакты
        </h2>
        <p className="text-lg" style={{ color: colors.muted }}>
          Мы всегда на связи для вас
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <div className="space-y-6">
            <div className="flex items-start space-x-3">
              <MapPin size={24} style={{ color: colors.accent }} />
              <div>
                <div className="font-semibold">Адрес</div>
                <div style={{ color: colors.muted }}>г. Тараз, ул. Пушкина, 5</div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Phone size={24} style={{ color: colors.accent }} />
              <div>
                <div className="font-semibold">Телефон</div>
                <div style={{ color: colors.muted }}>+7 (700) 123-45-67</div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Mail size={24} style={{ color: colors.accent }} />
              <div>
                <div className="font-semibold">Email</div>
                <div style={{ color: colors.muted }}>info@shahristan.kz</div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Clock size={24} style={{ color: colors.accent }} />
              <div>
                <div className="font-semibold">Режим работы</div>
                <div style={{ color: colors.muted }}>Круглосуточная регистрация</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="rounded-xl overflow-hidden shadow-lg">
          <iframe 
            src="https://maps.google.com/maps?q=Тараз+ул+Пушкина+5&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            title="Карта расположения отеля Shahristan"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white py-8">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <h3 className="text-2xl font-bold mb-2">Shahristan</h3>
          <p className="text-gray-400">4 звезды · Тараз, Казахстан</p>
        </div>
        
        <div className="flex space-x-6">
          <button 
            onClick={() => window.open(waLink('Вопрос по отелю Shahristan'), '_blank')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            WhatsApp
          </button>
          <a href="tel:+77001234567" className="text-gray-400 hover:text-white transition-colors">
            Позвонить
          </a>
        </div>
      </div>
      
      <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
        <p>&copy; 2024 Отель Shahristan. Все права защищены.</p>
      </div>
    </div>
  </footer>
);

const ScrollToTop = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!showTop) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 z-40"
      style={{ backgroundColor: colors.accent }}
    >
      <ArrowUp size={24} className="text-white" />
    </button>
  );
};

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Rooms />
      <Amenities />
      <Reviews />
      <CTABanner />
      <Contacts />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default App;
