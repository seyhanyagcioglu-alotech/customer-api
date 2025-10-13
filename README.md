# Customer API

Node.js ile geliştirilen, SOLID prensiplerini takip eden basit müşteri API'si.

## 🚀 Özellikler

- Tüm müşterileri listele
- Rastgele müşteri getir
- ID'ye göre müşteri getir
- SOLID prensipleri ve yazılım standartları
- Layered Architecture (Model-Service-Controller)
- Express.js framework
- Güvenlik middleware'leri (Helmet, CORS)
- Comprehensive error handling
- Request logging

## 📁 Proje Yapısı

```
customer-api/
├── src/
│   ├── controllers/        # Presentation Layer
│   │   └── CustomerController.js
│   ├── services/          # Business Logic Layer
│   │   └── CustomerService.js
│   ├── models/            # Domain Models
│   │   └── Customer.js
│   ├── routes/            # API Routes
│   │   └── customerRoutes.js
│   ├── data/              # Static Data
│   │   └── customers.json
│   └── app.js             # Main Application
├── package.json
└── README.md
```

## 🛠️ Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Uygulamayı başlatın:
```bash
# Production mode
npm start

# Development mode (nodemon)
npm run dev
```

## 📋 API Endpoints

### Base URL: `http://localhost:3000`

#### 1. Health Check
```
GET /
```
API'nin çalışır durumda olduğunu kontrol eder.

#### 2. Tüm Müşterileri Getir
```
GET /api/customers
```
Tüm müşteri kayıtlarını döndürür.

**Response:**
```json
{
  "success": true,
  "message": "Tüm müşteriler başarıyla getirildi",
  "data": [...],
  "count": 8,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 3. Rastgele Müşteri Getir
```
GET /api/customers/random
```
Rastgele seçilmiş bir müşteri kaydını döndürür.

**Response:**
```json
{
  "success": true,
  "message": "Rastgele müşteri başarıyla getirildi",
  "data": {
    "id": 3,
    "name": "Mehmet Kaya",
    "email": "mehmet.kaya@email.com",
    "phone": "+90 534 345 67 89",
    "address": "İzmir, Türkiye",
    "registrationDate": "2023-03-10"
  },
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 4. ID'ye Göre Müşteri Getir
```
GET /api/customers/:id
```
Belirtilen ID'ye sahip müşteri kaydını döndürür.

**Response:**
```json
{
  "success": true,
  "message": "Müşteri başarıyla getirildi",
  "data": {
    "id": 1,
    "name": "Ahmet Yılmaz",
    "email": "ahmet.yilmaz@email.com",
    "phone": "+90 532 123 45 67",
    "address": "İstanbul, Türkiye",
    "registrationDate": "2023-01-15"
  },
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🏗️ Mimari Prensipleri

### SOLID Prensipleri

1. **Single Responsibility Principle (SRP)**: Her sınıf tek bir sorumluluğa sahip
2. **Open/Closed Principle (OCP)**: Genişlemeye açık, değişikliğe kapalı
3. **Liskov Substitution Principle (LSP)**: Alt sınıflar üst sınıfların yerine geçebilir
4. **Interface Segregation Principle (ISP)**: İstemciler ihtiyaç duymadıkları arayüzlere bağımlı olmamalı
5. **Dependency Inversion Principle (DIP)**: Yüksek seviyeli modüller düşük seviyeli modüllere bağımlı olmamalı

### Katmanlı Mimari

- **Presentation Layer (Controllers)**: HTTP isteklerini yönetir
- **Business Logic Layer (Services)**: İş kurallarını uygular
- **Data Access Layer (Models)**: Veri modellerini tanımlar

## 🔧 Teknolojiler

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **Helmet**: Güvenlik middleware
- **CORS**: Cross-Origin Resource Sharing
- **Morgan**: HTTP request logger

## 📝 Geliştirme Notları

- Kod temizliği ve okunabilirlik önceliklidir
- Error handling her katmanda yapılmıştır
- Logging sistemi mevcuttur
- Güvenlik önlemleri alınmıştır
- API responses tutarlı format kullanır

## 🧪 Test

```bash
npm test
```

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.
