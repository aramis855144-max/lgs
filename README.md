# Web Tabanlı Yemek Planlama Uygulaması

## Klasör Yapısı

```
.
├── backend
│   ├── src
│   │   ├── data
│   │   │   ├── recipes.json
│   │   │   └── store.json
│   │   ├── routes
│   │   │   ├── recipes.js
│   │   │   └── shopping.js
│   │   ├── services
│   │   │   ├── recipeService.js
│   │   │   └── storage.js
│   │   └── server.js
│   └── package.json
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── RecipeCard.jsx
│   │   │   └── ShoppingList.jsx
│   │   ├── pages
│   │   │   └── App.jsx
│   │   ├── services
│   │   │   └── api.js
│   │   └── styles
│   │       └── app.css
│   └── package.json
└── README.md
```

## Kurulum

1. Kök dizinde bağımlılıkları kur:
   ```bash
   npm install
   npm run install:all
   ```
2. Uygulamayı çalıştır:
   ```bash
   npm run dev
   ```
3. Frontend: `http://localhost:5173`, Backend: `http://localhost:5000`


## Tarayıcıda Çalışmıyorsa (Hızlı Çözüm)

En sık sorun: backend servis dosya yolları çalışma dizinine bağlı olduğunda API ayağa kalksa bile veri okuyamaz. Bu sürümde bu düzeltildi.

### Adım adım güvenli başlatma

> `concurrently` kurulu değilse iki ayrı terminal kullanın:

**Terminal 1 (Backend):**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm run dev
```

Sonra tarayıcıdan `http://localhost:5173` açın.

### Kontrol listesi

1. Backend ayakta mı?
```bash
curl http://localhost:5000/api/health
```
Beklenen: `{ "ok": true }`

2. Tarayıcı konsolunda `ERR_CONNECTION_REFUSED` varsa backend çalışmıyordur.
3. Port çakışması varsa backend için:
```bash
PORT=5001 npm run dev
```
ve `frontend/src/services/api.js` içinde `baseURL` portunu `5001` yapın.


## Uygulamayı Nasıl Test Ederim?

### 1) Manuel UI testi (önerilen)

1. Tarayıcıda `http://localhost:5173` adresini aç.
2. Ana sayfada “Günlük Plan” bölümünde 3 öğün kartı göründüğünü doğrula.
3. Kategori filtresini sırayla `Sağlıklı`, `Lezzetli`, `Dengeli` seçip sonuçların değiştiğini kontrol et.
4. Arama kutusuna örn. `omlet` yazıp ilgili kartların filtrelendiğini doğrula.
5. “Evdeki malzemeler” alanına örn. `yumurta, ıspanak, biber` gir ve **Malzemeye göre öner** butonuna bas.
6. Tarif kartlarında “Eksikler” alanı çıktığını ve **Alışveriş listesine ekle** butonunun çalıştığını doğrula.
7. “Alışveriş Listesi” bölümünde:
   - checkbox ile “satın alındı” toggle çalışmalı,
   - `Sil` ile öğe kaldırılmalı.
8. Kart içindeki YouTube videolarının render edildiğini kontrol et.

### 2) API testi (terminal/cURL)

Backend çalışırken aşağıdaki komutları sırayla çalıştır:

```bash
# Sağlık kontrolü
curl http://localhost:5000/api/health

# Tarifleri listele
curl "http://localhost:5000/api/recipes"

# Kategori filtreli günlük plan
curl "http://localhost:5000/api/recipes/daily-plan?category=Sağlıklı"

# Malzeme bazlı öneri
curl -X POST http://localhost:5000/api/recipes/suggestions \
  -H "Content-Type: application/json" \
  -d '{"ingredients":["yumurta","ıspanak","biber"]}'

# Alışveriş listesine öğe ekle
curl -X POST http://localhost:5000/api/shopping-list \
  -H "Content-Type: application/json" \
  -d '{"item":"sarımsak"}'

# Alışveriş listesini getir
curl http://localhost:5000/api/shopping-list
```

### 3) Beklenen örnek sonuçlar

- `GET /api/health` ⇒ `{ "ok": true }`
- `POST /api/recipes/suggestions` ⇒ her tarif için `missingIngredients` alanı dönmeli.
- `POST /api/shopping-list` sonrası `GET /api/shopping-list` içinde yeni öğe görünmeli.

## Özellikler

- Günlük 3 öğün planı (kahvaltı, öğle, akşam) + kategori filtresi
- Malzemeye göre tarif önerileri
- Eksik malzemeleri gösterme + alışveriş listesine ekleme
- Tarif detayları (başlık, kategori, malzeme, adımlar, süre, kalori)
- YouTube video gömme
- Alışveriş listesinde ekle/sil/satın alındı işaretleme
- Arama, filtre ve loading durumları

## Opsiyonel Özellikler Notu

Mevcut sürüm demo odaklıdır. Sonraki iterasyonda şunlar eklenebilir:
- JWT ile kullanıcı girişi
- Favori tarifler
- Haftalık planlayıcı
- AI öneri motoru
