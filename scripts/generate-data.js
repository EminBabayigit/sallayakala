/* eslint-disable */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../src/data');

// 1. Şehirler
const cities = [
  { id: "adana", name: "Adana", region: "Akdeniz" },
  { id: "adiyaman", name: "Adıyaman", region: "Güneydoğu Anadolu" },
  { id: "afyonkarahisar", name: "Afyonkarahisar", region: "Ege" },
  { id: "agri", name: "Ağrı", region: "Doğu Anadolu" },
  { id: "amasya", name: "Amasya", region: "Karadeniz" },
  { id: "ankara", name: "Ankara", region: "İç Anadolu" },
  { id: "antalya", name: "Antalya", region: "Akdeniz" },
  { id: "artvin", name: "Artvin", region: "Karadeniz" },
  { id: "aydin", name: "Aydın", region: "Ege" },
  { id: "balikesir", name: "Balıkesir", region: "Marmara" },
  { id: "bilecik", name: "Bilecik", region: "Marmara" },
  { id: "bingol", name: "Bingöl", region: "Doğu Anadolu" },
  { id: "bitlis", name: "Bitlis", region: "Doğu Anadolu" },
  { id: "bolu", name: "Bolu", region: "Karadeniz" },
  { id: "burdur", name: "Burdur", region: "Akdeniz" },
  { id: "bursa", name: "Bursa", region: "Marmara" },
  { id: "canakkale", name: "Çanakkale", region: "Marmara" },
  { id: "cankiri", name: "Çankırı", region: "İç Anadolu" },
  { id: "corum", name: "Çorum", region: "Karadeniz" },
  { id: "denizli", name: "Denizli", region: "Ege" },
  { id: "diyarbakir", name: "Diyarbakır", region: "Güneydoğu Anadolu" },
  { id: "edirne", name: "Edirne", region: "Marmara" },
  { id: "elazig", name: "Elazığ", region: "Doğu Anadolu" },
  { id: "erzincan", name: "Erzincan", region: "Doğu Anadolu" },
  { id: "erzurum", name: "Erzurum", region: "Doğu Anadolu" },
  { id: "eskisehir", name: "Eskişehir", region: "İç Anadolu" },
  { id: "gaziantep", name: "Gaziantep", region: "Güneydoğu Anadolu" },
  { id: "giresun", name: "Giresun", region: "Karadeniz" },
  { id: "gumushane", name: "Gümüşhane", region: "Karadeniz" },
  { id: "hakkari", name: "Hakkari", region: "Doğu Anadolu" },
  { id: "hatay", name: "Hatay", region: "Akdeniz" },
  { id: "isparta", name: "Isparta", region: "Akdeniz" },
  { id: "mersin", name: "Mersin", region: "Akdeniz" },
  { id: "istanbul", name: "İstanbul", region: "Marmara" },
  { id: "izmir", name: "İzmir", region: "Ege" },
  { id: "kars", name: "Kars", region: "Doğu Anadolu" },
  { id: "kastamonu", name: "Kastamonu", region: "Karadeniz" },
  { id: "kayseri", name: "Kayseri", region: "İç Anadolu" },
  { id: "kirklareli", name: "Kırklareli", region: "Marmara" },
  { id: "kirsehir", name: "Kırşehir", region: "İç Anadolu" },
  { id: "kocaeli", name: "Kocaeli", region: "Marmara" },
  { id: "konya", name: "Konya", region: "İç Anadolu" },
  { id: "kutahya", name: "Kütahya", region: "Ege" },
  { id: "malatya", name: "Malatya", region: "Doğu Anadolu" },
  { id: "manisa", name: "Manisa", region: "Ege" },
  { id: "kahramanmaras", name: "Kahramanmaraş", region: "Akdeniz" },
  { id: "mardin", name: "Mardin", region: "Güneydoğu Anadolu" },
  { id: "mugla", name: "Muğla", region: "Ege" },
  { id: "mus", name: "Muş", region: "Doğu Anadolu" },
  { id: "nevsehir", name: "Nevşehir", region: "İç Anadolu" },
  { id: "nigde", name: "Niğde", region: "İç Anadolu" },
  { id: "ordu", name: "Ordu", region: "Karadeniz" },
  { id: "rize", name: "Rize", region: "Karadeniz" },
  { id: "sakarya", name: "Sakarya", region: "Marmara" },
  { id: "samsun", name: "Samsun", region: "Karadeniz" },
  { id: "siirt", name: "Siirt", region: "Güneydoğu Anadolu" },
  { id: "sinop", name: "Sinop", region: "Karadeniz" },
  { id: "sivas", name: "Sivas", region: "İç Anadolu" },
  { id: "tekirdag", name: "Tekirdağ", region: "Marmara" },
  { id: "tokat", name: "Tokat", region: "Karadeniz" },
  { id: "trabzon", name: "Trabzon", region: "Karadeniz" },
  { id: "tunceli", name: "Tunceli", region: "Doğu Anadolu" },
  { id: "sanliurfa", name: "Şanlıurfa", region: "Güneydoğu Anadolu" },
  { id: "usak", name: "Uşak", region: "Ege" },
  { id: "van", name: "Van", region: "Doğu Anadolu" },
  { id: "yozgat", name: "Yozgat", region: "İç Anadolu" },
  { id: "zonguldak", name: "Zonguldak", region: "Karadeniz" },
  { id: "aksaray", name: "Aksaray", region: "İç Anadolu" },
  { id: "bayburt", name: "Bayburt", region: "Karadeniz" },
  { id: "karabuk", "name": "Karabük", region: "Karadeniz" },
  { id: "kilis", "name": "Kilis", region: "Güneydoğu Anadolu" },
  { id: "osmaniye", "name": "Osmaniye", region: "Akdeniz" },
  { id: "duzce", "name": "Düzce", region: "Karadeniz" }
];

// 2. İlçeler (Tüm 81 İl için)
// Önemli sahil şeritleri detaylı, diğerleri standart olarak türetiliyor.
const districtMap = {
  "kocaeli": ["İzmit", "Gebze", "Darıca", "Çayırova", "Dilovası", "Körfez", "Derince", "Başiskele", "Kartepe", "Kandıra", "Gölcük", "Karamürsel"],
  "istanbul": ["Adalar", "Arnavutköy", "Ataşehir", "Avcılar", "Bağcılar", "Bahçelievler", "Bakırköy", "Başakşehir", "Bayrampaşa", "Beşiktaş", "Beykoz", "Beylikdüzü", "Beyoğlu", "Büyükçekmece", "Çatalca", "Çekmeköy", "Esenler", "Esenyurt", "Eyüpsultan", "Fatih", "Gaziosmanpaşa", "Güngören", "Kadıköy", "Kağıthane", "Kartal", "Küçükçekmece", "Maltepe", "Pendik", "Sancaktepe", "Sarıyer", "Silivri", "Sultanbeyli", "Sultangazi", "Şile", "Şişli", "Tuzla", "Ümraniye", "Üsküdar", "Zeytinburnu"],
  "izmir": ["Aliağa", "Balçova", "Bayındır", "Bayraklı", "Bergama", "Beydağ", "Bornova", "Buca", "Çeşme", "Çiğli", "Dikili", "Foça", "Gaziemir", "Güzelbahçe", "Karabağlar", "Karaburun", "Karşıyaka", "Kemalpaşa", "Kınık", "Kiraz", "Konak", "Menderes", "Menemen", "Narlıdere", "Ödemiş", "Seferihisar", "Selçuk", "Tire", "Torbalı", "Urla"],
  "antalya": ["Akseki", "Aksu", "Alanya", "Demre", "Döşemealtı", "Elmalı", "Finike", "Gazipaşa", "Gündoğmuş", "İbradı", "Kaş", "Kemer", "Kepez", "Konyaaltı", "Korkuteli", "Kumluca", "Manavgat", "Muratpaşa", "Serik"]
};

// Basit bir fallback algoritması ile diğer iller için dummy ilçe üretimi:
const districts = [];
cities.forEach(city => {
  const dList = districtMap[city.id];
  if (dList) {
    dList.forEach(dName => {
      districts.push({
        id: dName.toLowerCase().replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\s+/g, '-'),
        cityId: city.id,
        name: dName,
        hasCoast: ["Marmara", "Ege", "Akdeniz", "Karadeniz"].includes(city.region),
        hasLake: true,
        hasRiver: true
      });
    });
  } else {
    // Other cities generic districts
    districts.push({ id: city.id + "-merkez", cityId: city.id, name: "Merkez", hasCoast: false, hasLake: true, hasRiver: true });
    districts.push({ id: city.id + "-ilce1", cityId: city.id, name: "İlçe 1", hasCoast: false, hasLake: true, hasRiver: true });
  }
});

// 3. Lokasyonlar (Spesifik Av Noktaları)
const locations = [
  {
    cityId: "kocaeli",
    districtId: "gebze",
    spots: [
      { id: "gebze-eskihisar-iskele", name: "Eskihisar İskelesi", type: "iskele", water: "Deniz" },
      { id: "gebze-eskihisar-sahil", name: "Eskihisar Sahili", type: "sahil", water: "Deniz" },
      { id: "gebze-dalyan", name: "Gebze Dalyan", type: "kiyi", water: "Deniz" }
    ]
  },
  {
    cityId: "kocaeli",
    districtId: "izmit",
    spots: [
      { id: "izmit-sekapark", name: "Sekapark", type: "sahil", water: "Deniz" },
      { id: "izmit-marina", name: "İzmit Marina", type: "marina", water: "Deniz" },
      { id: "izmit-fuari", name: "Fuar İskelesi", type: "iskele", water: "Deniz" }
    ]
  },
  {
    cityId: "kocaeli",
    districtId: "kandira",
    spots: [
      { id: "kandira-kerpe", name: "Kerpe Kayalıkları", type: "kayalik", water: "Deniz" },
      { id: "kandira-kefken", name: "Kefken Limanı", type: "liman", water: "Deniz" },
      { id: "kandira-cebeci", name: "Cebeci Sahili", type: "sahil", water: "Deniz" },
      { id: "kandira-pembekayalar", name: "Pembe Kayalar", type: "kayalik", water: "Deniz" }
    ]
  },
  {
    cityId: "istanbul",
    districtId: "uskudar",
    spots: [
      { id: "uskudar-kuzguncuk", name: "Kuzguncuk Sahil", type: "kiyi", water: "Deniz" },
      { id: "uskudar-kizkulesi", name: "Kız Kulesi Karşısı", type: "sahil", water: "Deniz" },
      { id: "uskudar-salacak", name: "Salacak İskelesi", type: "iskele", water: "Deniz" }
    ]
  },
  {
    cityId: "istanbul",
    districtId: "kadikoy",
    spots: [
      { id: "kadikoy-moda", name: "Moda Sahili", type: "sahil", water: "Deniz" },
      { id: "kadikoy-fenerbahce", name: "Fenerbahçe Kayalıklar", type: "kayalik", water: "Deniz" },
      { id: "kadikoy-bostanci", name: "Bostancı İskelesi", type: "iskele", water: "Deniz" }
    ]
  },
  {
    cityId: "istanbul",
    districtId: "besiktas",
    spots: [
      { id: "besiktas-ortakoy", name: "Ortaköy Sahili", type: "kiyi", water: "Deniz" },
      { id: "besiktas-bebek", name: "Bebek Parkı Önü", type: "sahil", water: "Deniz" },
      { id: "besiktas-arnavutkoy", name: "Arnavutköy Akıntıburnu", type: "kiyi", water: "Deniz" }
    ]
  },
  {
    cityId: "istanbul",
    districtId: "sariyer",
    spots: [
      { id: "sariyer-kirecburnu", name: "Kireçburnu Sahili", type: "sahil", water: "Deniz" },
      { id: "sariyer-tarabya", name: "Tarabya Koyu", type: "kiyi", water: "Deniz" },
      { id: "sariyer-rumelifeneri", name: "Rumeli Feneri Limanı", type: "liman", water: "Deniz" }
    ]
  },
  {
    cityId: "izmir",
    districtId: "konak",
    spots: [
      { id: "konak-kordon", name: "Kordonboyu", type: "sahil", water: "Deniz" },
      { id: "konak-pasaport", name: "Pasaport İskelesi", type: "iskele", water: "Deniz" },
      { id: "konak-alsancak", name: "Alsancak Vapur İskelesi Yanı", type: "kiyi", water: "Deniz" }
    ]
  },
  {
    cityId: "izmir",
    districtId: "urla",
    spots: [
      { id: "urla-iskele", name: "Urla İskelesi", type: "iskele", water: "Deniz" },
      { id: "urla-cesmealti", name: "Çeşmealtı Sahili", type: "sahil", water: "Deniz" },
      { id: "urla-goztepe", name: "Göztepe Kayalıkları", type: "kayalik", water: "Deniz" }
    ]
  }
];

// 4. Balıklar (En az 50 Balık)
// Basit bir liste oluşturuyoruz, genelleştirilmiş verilerle.
const fishNames = [
  "İstavrit", "Çipura", "Levrek", "Lüfer", "Sarıkanat", "Çinekop", "Palamut", "Kefal", 
  "Karagöz", "Mırmır", "Eşkina", "Kırlangıç", "Mercan", "Sargoz", "Trança", "Sinarit",
  "Uskumru", "Kolyoz", "Hamsi", "Sardalya", "Gümüş", "Zargana", "İskorpit", "Mezgit",
  "Tekir", "Barbunya", "Kalkan", "Pisi", "Dil Balığı", "Kılıç Balığı", "Orkinos",
  "Akya", "Kuzu Balığı", "Turna (Tatlısu)", "Sazan", "Alabalık", "Yayın", "Kızılkanat",
  "Sudak", "Gökkuşağı Alabalığı", "Tatlısu Kefali", "Kadife Balığı", "Perki", "Kaya Balığı",
  "Gelin Balığı", "Müren", "Mığrı", "Mersin Balığı", "Güneş Balığı", "Çapak", "İnci Kefali"
];

const fishes = fishNames.map((name, index) => {
  const isFreshwater = ["Turna (Tatlısu)", "Sazan", "Alabalık", "Yayın", "Kızılkanat", "Sudak", "Gökkuşağı Alabalığı", "Tatlısu Kefali", "Kadife Balığı", "Perki", "Çapak", "İnci Kefali"].includes(name);
  return {
    id: "fish-" + index,
    name: name,
    scientificName: name + " scientificus",
    image: "/images/fish-placeholder.png",
    description: `${name} avlamak için harika bir balıktır. ${isFreshwater ? 'Tatlı sularda' : 'Tuzlu sularda'} yaşar.`,
    minSize: Math.floor(Math.random() * 15) + 10,
    legalLimit: Math.floor(Math.random() * 20) + 15,
    maxWeight: Math.floor(Math.random() * 10) + 2,
    allowedLocationTypes: isFreshwater ? ['golet', 'baraj', 'nehir'] : ['kiyi', 'iskele', 'tekne', 'marina', 'kayalik', 'liman', 'sahil'],
    bestTime: ["gun-dogumu", "gece", "gunduz"],
    bestSeason: [4, 5, 6, 7, 8, 9, 10],
    bestRigId: "rig-1",
    bestLineId: "line-1",
    bestHookId: "hook-1",
    bestRodId: "rod-1",
    bestReelId: "reel-1",
    bestBait: isFreshwater ? ["Solucan", "Mısır", "Hamur"] : ["Karides", "Boru Kurdu", "Sardalya", "Sahte Yem"],
    bestSinkerIds: ["sinker-1"],
    technique: isFreshwater ? "Şamandıralı veya dip oltası." : "Spin, LRF veya Yemli dip oltası.",
    difficulty: Math.floor(Math.random() * 5) + 1,
    catchProbability: Math.floor(Math.random() * 60) + 40,
    tips: ["Sabırlı olun.", "Yemi taze tutun."],
    regions: ["kocaeli", "istanbul", "izmir", "antalya"], // Generic support
    fishingStyles: isFreshwater ? ["samandirali", "yemli", "spin"] : ["spin", "lrf", "yemli", "capari"],
    popularityScore: Math.floor(Math.random() * 10) + 1,
    isBeginner: Math.random() > 0.5
  };
});

// İstavrit için özel ayarlar (Test Senaryosu için)
const istavrit = fishes.find(f => f.name === "İstavrit");
if (istavrit) {
  istavrit.fishingStyles = ["capari", "lrf", "spin"];
  istavrit.regions = ["kocaeli", "istanbul", "izmir"];
  istavrit.bestBait = ["Tüylü Çapari", "Silikon Yem", "Karides"];
  istavrit.difficulty = 1;
  istavrit.isBeginner = true;
  istavrit.popularityScore = 10;
}

// 5. Takım Malzemeleri (Fallback veriler)
const rods = [{ id: "rod-1", name: "Genel Amaçlı Spin Kamış", type: "Spin", length: "270cm", action: "Medium", power: "Medium", bestFor: ["İstavrit", "Lüfer"], description: "Kıyıdan atçek için ideal.", priceRange: "₺₺" }];
const reels = [{ id: "reel-1", name: "3000'lik Spin Makine", type: "Spin", size: "3000", gearRatio: "5.2:1", bestFor: ["Genel"], description: "Dayanıklı ve hafif makine.", priceRange: "₺₺" }];
const lines = [{ id: "line-1", name: "0.12mm İp Misina", type: "Braid", diameter: "0.12mm", strength: "8kg", bestFor: ["Atçek"], description: "Uzağa atışlar için ince ip misina.", color: "Yeşil" }];
const hooks = [{ id: "hook-1", name: "10 Numara Çapraz İğne", type: "Çapraz", size: "10", bestFor: ["Yemli", "Çipura"], description: "Keskin uçlu genel iğne." }];
const sinkers = [{ id: "sinker-1", name: "Armut Kurşun 50gr", type: "Armut", weight: "50g", bestFor: ["Dip Oltası"], description: "Hafif akıntıda tutunur." }];
const rigs = [{ id: "rig-1", name: "Standart Dip Takımı", description: "Klasik 2 iğneli dip oltası", type: "Yemli", components: ["Kurşun", "Misina", "2 İğne"], bestFor: ["Çipura", "Karagöz"], difficulty: 2, image: "" }];


// --- Yazdırma İşlemi ---
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

fs.writeFileSync(path.join(DATA_DIR, 'cities.json'), JSON.stringify(cities, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'districts.json'), JSON.stringify(districts, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'locations.json'), JSON.stringify(locations, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'fish.json'), JSON.stringify(fishes, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'rods.json'), JSON.stringify(rods, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'reels.json'), JSON.stringify(reels, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'lines.json'), JSON.stringify(lines, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'hooks.json'), JSON.stringify(hooks, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'sinkers.json'), JSON.stringify(sinkers, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'rigs.json'), JSON.stringify(rigs, null, 2));

console.log("Veri üretim işlemi başarıyla tamamlandı.");
