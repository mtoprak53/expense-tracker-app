# Railway'e Deployment ve Güncelleme Rehberi

Railway, Docker konteynerlerini deploy etmek için harika bir platform! İşte adım adım nasıl yapacağınız:

## 1. Railway'e Deployment

### A. Gerekli Dosyalar

**railway.json** (proje köküne ekleyin):
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "docker-compose up --build"
  }
}
```

**Dockerfile.production** (proje köküne ekleyin - backend için):
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

EXPOSE 3001

CMD ["npm", "start"]
```

### B. Environment Variables (Çevre Değişkenleri)

Railway dashboard'unda şu environment variables'ları ekleyin:

```
NODE_ENV=production
DB_HOST=postgres
DB_PORT=5432
DB_NAME=expense_db
DB_USER=postgres
DB_PASSWORD=railway_provided_password
JWT_SECRET=your_super_secret_jwt_key_here
NEXT_PUBLIC_API_URL=https://your-app-name.railway.app
```

### C. Railway'e Deploy Adımları

1. **Railway hesabı oluşturun**: https://railway.app
2. **Yeni proje oluşturun**: "New Project" → "Deploy from GitHub repo"
3. **GitHub reposunu bağlayın**
4. **Environment variables'ları ekleyin**
5. **PostgreSQL ekleyin**: Railway dashboard'unda "PostgreSQL" ekleyin
6. **Deploy otomatik başlayacak**

## 2. GitHub Repository Yapılandırması

### .github/workflows/deploy.yml (CI/CD için)
```yaml
name: Deploy to Railway

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Railway
        uses: railwayapp/action@v1.1.0
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          service: your-service-name
          environment: production
```

## 3. Production için Güncellemeler

### package.json Scripts Güncellemesi

**backend/package.json**:
```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "migrate": "node scripts/migrate.js"
  }
}
```

**frontend/package.json**:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

## 4. Veritabanı Migration Scripti

**backend/scripts/migrate.js** (oluşturun):
```javascript
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function migrate() {
  try {
    console.log('Running database migrations...');
    
    // Users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Expenses table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS expenses (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        amount DECIMAL(10, 2) NOT NULL,
        description VARCHAR(255),
        category VARCHAR(50),
        date DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('Migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
```

## 5. Docker-compose.production.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:13-alpine
    environment:
      POSTGRES_DB: expense_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  backend:
    build: 
      context: ./backend
      dockerfile: Dockerfile.production
    ports:
      - "3001:3001"
    environment:
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: expense_db
      DB_USER: postgres
      DB_PASSWORD: ${DB_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
    depends_on:
      - postgres
    restart: unless-stopped
    command: sh -c "npm run migrate && npm start"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.production
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: https://your-app-name.railway.app
    depends_on:
      - backend
    restart: unless-stopped

volumes:
  postgres_data:
```

## 6. Güncelleme Yapma Süreci

### A. Yerelde Değişiklik Yapma
```bash
# 1. Kodda değişiklik yap
git add .
git commit -m "Added new feature"
git push origin main

# 2. Railway otomatik deploy edecek
```

### B. Manuel Deploy (Gerekirse)
```bash
# Railway CLI kurulumu
npm install -g @railway/cli

# Login olma
railway login

# Projeyi seçme
railway link

# Deploy etme
railway deploy
```

### C. Environment Variables Güncelleme
```bash
railway variables set JWT_SECRET=new_super_secret_key
railway variables set NODE_ENV=production
```

## 7. Önemli Railway Komutları

```bash
# Logları görüntüleme
railway logs

# Environment variables listeleme
railway variables

# Container shell'e erişim
railway run bash

# Database'e bağlanma
railway run psql -U postgres -d expense_db
```

## 8. Troubleshooting (Sorun Giderme)

### Common Issues:
1. **Database bağlantı hatası**: Environment variables'ları kontrol et
2. **Build hatası**: `railway logs` komutu ile logları incele
3. **Port çakışması**: Railway otomatik port atar, environment variable'larda belirtmene gerek yok

### Logları İzleme:
```bash
railway logs --follow
```

Bu setup ile:
- ✅ GitHub'a push yaptığınızda otomatik deploy
- ✅ Environment variables Railway dashboard'undan yönetilebilir
- ✅ PostgreSQL Railway tarafından yönetilir
- ✅ Kolayca güncelleme yapabilirsiniz
- ✅ Logları ve performansı izleyebilirsiniz

Railway, Docker konteynerlerini yönetmek için mükemmel bir platform! 🚀



# GIT

Tabii, temel Git komutlarını kategorilere ayırarak listeleyeyim:

## 🆕 Depo (Repository) Oluşturma ve Kopyalama
```bash
# Yeni depo oluşturma
git init

# Uzaktan depo kopyalama
git clone <url>
```

## 📁 Dosya İzleme ve Değişiklikler
```bash
# Tüm değişiklikleri göster
git status

# Dosyayı izlemeye alma
git add <dosya-adi>

# Tüm değişiklikleri izlemeye alma
git add .

# Değişiklikleri commit etme
git commit -m "Commit mesajı"

# Dosyayı izlemeyi bırakma (silmeden)
git rm --cached <dosya-adi>
```

## 📊 Geçmiş ve Durum
```bash
# Commit geçmişini göster
git log

# Kısa commit geçmişi
git log --oneline

# Değişiklik farklarını göster
git diff
```

## 🌿 Branch (Dal) İşlemleri
```bash
# Branch listeleme
git branch

# Yeni branch oluşturma
git branch <branch-adi>

# Branch değiştirme
git checkout <branch-adi>

# Yeni branch oluşturup geçme
git checkout -b <branch-adi>

# Branch birleştirme
git merge <branch-adi>
```

## ☁️ Uzak Depo İşlemleri
```bash
# Uzak depo ekleme
git remote add origin <url>

# Değişiklikleri gönderme
git push origin <branch-adi>

# Değişiklikleri çekme
git pull origin <branch-adi>

# Uzak depoları listeleme
git remote -v
```

## ↩️ Geri Alma İşlemleri
```bash
# Son commit'i geri alma (değişiklikleri koruyarak)
git reset --soft HEAD~1

# Son commit'i geri alma (değişiklikleri silmeden)
git reset HEAD~1

# Son commit'i geri alma (tüm değişiklikleri silerek)
git reset --hard HEAD~1
```

Bu temel komutlar Git kullanımı için yeterli olacaktır. Herhangi bir komutla ilgili daha detaylı bilgi isterseniz söyleyin!




