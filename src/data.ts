import { Neighborhood, Place } from './types';

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'denizevleri',
    name: 'Denizevleri',
    about: 'Denizevleri Mahallesi, Atakum sahil bandının rekreasyon, spor ve sosyal yaşam odaklarını bir araya getiren önemli bir merkezidir. Modern peyzaj alanları, her yaş grubuna hitap eden yürüyüş ve bisiklet parkurları, geniş plajları ve sahil boyu uzanan kaliteli kafeleriyle Samsun halkının ve ziyaretçilerin en gözde buluşma noktalarından biridir. Yaz aylarında festival tadında etkinliklere, açık hava sanat buluşmalarına ve heyecan verici su sporlarına ev sahipliği yapar.',
    distanceFromStart: 900, // in meters
    nextNeighborhoodName: 'Mimar Sinan',
    nextNeighborhoodDistance: 970, // in meters
    color: '#82a3bc',
    places: [
      {
        id: 'sanat-merkezi',
        name: 'Atakum Sanat Merkezi',
        category: 'sanat',
        distance: '450m',
        distanceVal: 450,
        image: '/sanat_merkezi.jpg',
        description: 'Tiyatro, konser, sergi ve çeşitli kültürel etkinliklere ev sahipliği yapan Atakum\'un en prestijli kültür yapısıdır. Geniş meydanı ve modern mimarisi ile sanatsal buluşmaların kalbidir.',
        neighborhoodId: 'denizevleri',
        rating: 4.8,
        workingHours: '09:00 - 22:00',
        amenities: ['Amfi Tiyatro', 'Sergi Salonu', 'Otopark', 'Cafe', 'Engelli Erişimi']
      },
      {
        id: 'golf-sahasi',
        name: 'Atakum Golf Sahası',
        category: 'spor',
        distance: '700m',
        distanceVal: 700,
        image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=600&q=80',
        description: 'Deniz esintisi eşliğinde golf oynamanın keyfini çıkarabileceğiniz, uluslararası standartlarda tasarlanmış sahil golf kulübüdür. Hem profesyoneller hem de yeni başlayanlar için uygundur.',
        neighborhoodId: 'denizevleri',
        rating: 4.6,
        workingHours: '08:00 - 20:00',
        amenities: ['Eğitim Alanı', 'Malzeme Kiralama', 'Kafeterya', 'Giyinme Odası']
      },
      {
        id: 'bisiklet-istasyonu-1',
        name: 'Denizevleri Bisiklet Kiralama',
        category: 'bisiklet',
        distance: '150m',
        distanceVal: 150,
        image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80',
        description: 'Akıllı bisiklet kiralama sistemi ile sahil boyunca kesintisiz pedal çevirin. Tek bir dokunuşla bisikletinizi alın ve Atakum sahilinin keyfini çıkarın.',
        neighborhoodId: 'denizevleri',
        rating: 4.4,
        workingHours: '24 Saat Açık',
        amenities: ['Akıllı Kilitleme', 'Elektrikli Bisiklet', 'Kask Kiralama', 'Mobil Ödeme']
      },
      {
        id: 'basketbol-sahasi',
        name: 'Basketbol Sahası',
        category: 'spor',
        distance: '300m',
        distanceVal: 300,
        image: '/basketbol_sahasi.jpg',
        description: 'Atakum sahilinde, deniz havası eşliğinde arkadaşlarınızla basketbol oynayabileceğiniz modern ve halka açık basketbol sahasıdır.',
        neighborhoodId: 'denizevleri',
        rating: 4.6,
        workingHours: '24 Saat Açık',
        amenities: ['Aydınlatma', 'Açık Saha', 'Deniz Manzarası', 'Oturma Alanları']
      },
      {
        id: 'denizevleri-plaj',
        name: 'Mavi Bayraklı Denizevleri Plajı',
        category: 'plaj',
        distance: '100m',
        distanceVal: 100,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        description: 'İnce kum yapısı ve temiz sularıyla ödüllendirilmiş mavi bayraklı plaj. Şezlong kiralama imkanları, soyunma kabinleri ve cankurtaran hizmeti mevcuttur.',
        neighborhoodId: 'denizevleri',
        rating: 4.7,
        workingHours: '08:00 - 19:00 (Cankurtaran Aktif)',
        amenities: ['Şezlong & Şemsiye', 'Soyunma Kabini', 'Duş', 'Cankurtaran', 'Voleybol Alanı']
      },
      {
        id: 'golf-plaji',
        name: 'Mavi Bayraklı Golf Plajı',
        category: 'plaj',
        distance: '350m',
        distanceVal: 350,
        image: 'https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&w=600&q=80',
        description: 'Atakum sahil şeridinde yer alan, golf sahasına komşu ve yüksek hizmet kalitesiyle ödüllendirilmiş mavi bayraklı muhteşem bir plaj.',
        neighborhoodId: 'denizevleri',
        rating: 4.7,
        workingHours: '08:00 - 19:00 (Cankurtaran Aktif)',
        amenities: ['Duş & Soyunma Kabini', 'Şezlong Kiralama', 'Cankurtaran Hizmeti', 'Kafeterya', 'Plaj Voleybolu']
      },
      {
        id: 'cocuk-parki',
        name: 'Çocuk Parkı',
        category: 'park',
        distance: '350m',
        distanceVal: 350,
        image: '/cocuk_parki.jpg',
        description: 'Çocukların güvenli ve keyifli bir şekilde vakit geçirebileceği modern oyun grupları ve ağaç ev konseptli kaydıraklarıyla donatılmış tematik çocuk oyun alanıdır.',
        neighborhoodId: 'denizevleri',
        rating: 4.8,
        workingHours: '24 Saat Açık',
        amenities: ['Ağaç Ev Kaydırak', 'Salıncaklar', 'Güvenli Zemin', 'Oturma Bankları', 'Yeşil Alan']
      },
      {
        id: 'halka-acik-tuvalet',
        name: 'Halka Açık Tuvalet',
        category: 'park',
        distance: '200m',
        distanceVal: 200,
        image: '/halka_acik_tuvalet.jpg',
        description: 'Denizevleri sahilinde yer alan, modern ve son derece temiz halka açık tuvalet ve duş tesisidir.',
        neighborhoodId: 'denizevleri',
        rating: 4.3,
        workingHours: 'Sınırsız',
        amenities: ['Modern Duşlar', 'Engelli Erişimi', 'Bebek Bakım Odası', 'Hijyenik Alan']
      }
    ]
  },
  {
    id: 'mimar-sinan',
    name: 'Mimar Sinan',
    about: 'Mimar Sinan Mahallesi sahil bölgesi, Atakum\'un en hareketli eğlence ve gastronomi destinasyonlarından biridir. Çobanlı İskelesi gibi ikonik bir yapıya ev sahipliği yapan bu bölge, yürüyüş yolları, çocuk oyun parkları ve gençlerin spor yapabileceği açık hava arenalarıyla donatılmıştır. Akşam saatlerinde iskeledeki ışıklandırmalar ve canlı sokak müzisyenleri eşliğinde bambaşka bir atmosfere bürünür.',
    distanceFromStart: 1870,
    nextNeighborhoodName: 'Cumhuriyet',
    nextNeighborhoodDistance: 1200,
    color: '#ffdd67',
    places: [
      {
        id: 'cobanli-iskelesi',
        name: 'İkonik Çobanlı İskelesi',
        category: 'park',
        distance: '200m',
        distanceVal: 200,
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
        description: 'Denizin ortasına doğru uzanan, Atakum sahilinin en ünlü simgesidir. Gün batımı fotoğrafçıları, balık tutanlar ve yürüyüşe çıkanlar için vazgeçilmez bir uğrak noktasıdır.',
        neighborhoodId: 'mimar-sinan',
        rating: 4.9,
        workingHours: '24 Saat Açık',
        amenities: ['Seyir Terası', 'Fotoğraf Noktası', 'Işıklandırma', 'Oturma Alanları']
      },
      {
        id: 'tenis-kulubu',
        name: 'Atakum Belediye Tenis Kulübü',
        category: 'spor',
        distance: '350m',
        distanceVal: 350,
        image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=600&q=80',
        description: 'Açık ve kapalı tenis kortlarıyla hizmet veren kulüp, profesyonel hocalar eşliğinde eğitim imkanları ve her seviyeden oyuncular için turnuvalar sunmaktadır.',
        neighborhoodId: 'mimar-sinan',
        rating: 4.5,
        workingHours: '08:00 - 22:00',
        amenities: ['Toprak Kort', 'Sert Zemin Kort', 'Ekipman Kiralama', 'Soyunma Odası', 'Kafeterya']
      },
      {
        id: 'burger-port',
        name: 'Liman Gurme Burger',
        category: 'yemek',
        distance: '120m',
        distanceVal: 120,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
        description: 'Ev yapımı sosları ve %100 dana etinden hazırlanan enfes köfteleriyle sahilin en popüler burger mekanıdır. Vegan seçenekler de mevcuttur.',
        neighborhoodId: 'mimar-sinan',
        rating: 4.7,
        workingHours: '11:30 - 23:30',
        amenities: ['Bahçe Alanı', 'Hızlı Servis', 'Vegan Menü', 'Paket Servis', 'Çocuk Menüsü']
      },
      {
        id: 'skate-park',
        name: 'Adrenalin Skatepark',
        category: 'spor',
        distance: '500m',
        distanceVal: 500,
        image: 'https://images.unsplash.com/photo-1520156473893-04479883e157?auto=format&fit=crop&w=600&q=80',
        description: 'Kaykay, paten ve BMX kullanıcıları için özel tasarlanmış rampalar, yarı borular ve engeller barındıran macera dolu bir eğlence alanıdır.',
        neighborhoodId: 'mimar-sinan',
        rating: 4.3,
        workingHours: '24 Saat Açık',
        amenities: ['Seyirci Tribünü', 'Aydınlatma', 'İlk Yardım Noktası', 'Yakınında Büfe']
      }
    ]
  },
  {
    id: 'omurevleri',
    name: 'Cumhuriyet',
    about: 'Cumhuriyet bölgesi, Atakum sahilinin sakinlik ve doğallık ile modern şehir yapısını mükemmel bir şekilde harmanladığı noktadır. Geniş yeşil alanları, çocukların güvenle oynayabileceği tematik parkları, deniz bisikleti ve yelken kulübü gibi su aktiviteleriyle ailelerin öncelikli tercihidir. Kumsalda kitap okumak, yoga yapmak veya sakin bir sabah yürüyüşü için ideal bir huzur köşesidir.',
    distanceFromStart: 3070,
    nextNeighborhoodName: 'Güzelyalı',
    nextNeighborhoodDistance: 1500,
    color: '#d54b3e',
    places: [
      {
        id: 'yelken-kulubu',
        name: 'Atakum Yelken & Su Sporları Kulübü',
        category: 'spor',
        distance: '400m',
        distanceVal: 400,
        image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=600&q=80',
        description: 'Yelkenli eğitimi, kano kiralama ve rüzgar sörfü gibi su sporları aktiviteleriyle Karadeniz\'in hırçın sularında heyecan verici deneyimler sunan resmi tescilli bir spor kulübüdür.',
        neighborhoodId: 'omurevleri',
        rating: 4.8,
        workingHours: '09:00 - 18:30',
        amenities: ['Yelken Eğitimi', 'Kano Kiralama', 'Sörf Okulu', 'Cankurtaran Botu', 'Duş Alanı']
      },
      {
        id: 'sevgi-parki',
        name: 'Sevgi & Hoşgörü Tematik Parkı',
        category: 'park',
        distance: '150m',
        distanceVal: 150,
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80',
        description: 'Gül bahçeleri, dekoratif köprüleri ve göletleri ile donatılmış harika bir doğa kaçamağı. Ağaçların gölgesinde piknik yapabilir, kuş sesleri eşliğinde dinlenebilirsiniz.',
        neighborhoodId: 'omurevleri',
        rating: 4.6,
        workingHours: '24 Saat Açık',
        amenities: ['Piknik Masaları', 'Gölet', 'Çocuk Parkı', 'Evcil Hayvan Alanı', 'Süs Havuzu']
      },
      {
        id: 'kitap-cafe',
        name: 'Martı Kitap & Kahve Evi',
        category: 'yemek',
        distance: '280m',
        distanceVal: 280,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
        description: 'Binlerce kitap seçeneği ve taze demlenmiş özel kahveleriyle huzurlu bir çalışma ve okuma ortamı sunar. Deniz manzaralı pencereleri ilham vericidir.',
        neighborhoodId: 'omurevleri',
        rating: 4.9,
        workingHours: '08:30 - 23:00',
        amenities: ['Çalışma Masaları', 'Zengin Kitaplık', 'Sessiz Bölüm', 'Priz & Wi-Fi', 'Vegan İçecekler']
      }
    ]
  },
  {
    id: 'kurupelit',
    name: 'Güzelyalı',
    about: 'Güzelyalı bölgesi, özellikle Marina ve Yat Limanı bölgesiyle Atakum\'un incisidir. Çevresinde lüks yatların, balıkçı teknelerinin yanaştığı liman, gün batımında tekne turları ve deniz kenarında lüks gurme restoran deneyimleri sunar. Üniversite kampüsüne yakınlığı sebebiyle dinamik, enerjik bir genç nüfusa ve bol miktarda canlı müzik mekanına sahiptir.',
    distanceFromStart: 4570,
    nextNeighborhoodName: 'Körfez (Son İstasyon)',
    nextNeighborhoodDistance: 0,
    color: '#416c57',
    places: [
      {
        id: 'yat-limani',
        name: 'Güzelyalı Yat Limanı & Marina',
        category: 'park',
        distance: '100m',
        distanceVal: 100,
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
        description: 'Yatların sığındığı, rıhtımında yürüyüş yapması son derece keyifli olan modern marinadır. Çevredeki deniz feneri harika bir manzara sunar.',
        neighborhoodId: 'kurupelit',
        rating: 4.8,
        workingHours: '24 Saat Açık',
        amenities: ['Yat Bağlama', 'Güvenlik', 'Deniz Feneri Yolu', 'Tekne Turları']
      },
      {
        id: 'fener-balik',
        name: 'Fener Restoran (Deniz Ürünleri)',
        category: 'yemek',
        distance: '250m',
        distanceVal: 250,
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
        description: 'Güzelyalı Marinası manzarasına hakim, taze Karadeniz balıklarını ve mezelerini en üst düzey servis kalitesiyle sunan ünlü bir şık restorandır.',
        neighborhoodId: 'kurupelit',
        rating: 4.7,
        workingHours: '12:00 - 01:00',
        amenities: ['Lüks İç Tasarım', 'Geniş Kav', 'Taze Deniz Ürünleri', 'Vale Park', 'Canlı Müzik']
      },
      {
        id: 'beach-volley-kurupelit',
        name: 'Pro-Arena Plaj Voleybolu',
        category: 'spor',
        distance: '300m',
        distanceVal: 300,
        image: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?auto=format&fit=crop&w=600&q=80',
        description: 'Sahilin altın kumları üzerine kurulmuş, profesyonel aydınlatmaya sahip plaj voleybolu kortları. Akşam maçları ve mahalleler arası turnuvalar için idealdir.',
        neighborhoodId: 'kurupelit',
        rating: 4.4,
        workingHours: '08:00 - 23:00',
        amenities: ['Gece Aydınlatması', 'Duşlar', 'Hakem Koltuğu', 'Skor Tablosu']
      }
    ]
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'Tümü', icon: 'Sparkles' },
  { id: 'yemek', name: 'Yemek Alanı', icon: 'Utensils', get count() { return NEIGHBORHOODS.flatMap(n => n.places).filter(p => p.category === 'yemek').length; } },
  { id: 'bisiklet', name: 'Bisiklet Yolu', icon: 'Bike', get count() { return NEIGHBORHOODS.flatMap(n => n.places).filter(p => p.category === 'bisiklet').length; } },
  { id: 'spor', name: 'Spor & Aktivite', icon: 'Dribbble', get count() { return NEIGHBORHOODS.flatMap(n => n.places).filter(p => p.category === 'spor').length; } },
  { id: 'sanat', name: 'Sanat & Kültür', icon: 'Music', get count() { return NEIGHBORHOODS.flatMap(n => n.places).filter(p => p.category === 'sanat').length; } },
  { id: 'plaj', name: 'Plaj & Kum', icon: 'Umbrella', get count() { return NEIGHBORHOODS.flatMap(n => n.places).filter(p => p.category === 'plaj').length; } },
  { id: 'park', name: 'Park & Manzara', icon: 'Compass', get count() { return NEIGHBORHOODS.flatMap(n => n.places).filter(p => p.category === 'park').length; } }
];
